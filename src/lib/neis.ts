import { ALLERGY_MAP, DailyMealResponse, DishItem, MealDetail } from '@/types/meal';

const ATPT_OFCDC_SC_CODE = 'C10'; // 부산광역시교육청
const SD_SCHUL_CODE = '7150138'; // 부산동고등학교
const NEIS_API_BASE = 'https://open.neis.go.kr/hub/mealServiceDietInfo';

const POPULAR_KEYWORDS = [
  '치킨', '닭강정', '버거', '햄버거', '돈까스', '돈가스', '피자', '스파게티', '파스타', 
  '떡볶이', '갈비', '삼겹살', '보쌈', '마라', '탕수육', '소바', '라멘', '라면',
  '불고기', '스테이크', '치즈볼', '와플', '아이스크림', '타코야끼', '빙수', '핫도그',
  '짜장', '짬뽕', '마제소바', '뿌링클', '지파이', '오븐구이', '소시지', '만두', '닭'
];

export function parseDishString(rawText: string): DishItem[] {
  if (!rawText) return [];

  const lines = rawText.split(/<br\s*\/?>|\n/).map(l => l.trim()).filter(Boolean);

  return lines.map(line => {
    const allergyMatch = line.match(/\(([0-9.]+)\)/);
    let allergies: number[] = [];
    let name = line;

    if (allergyMatch) {
      name = line.replace(/\([0-9.]+\)/, '').trim();
      allergies = allergyMatch[1]
        .split('.')
        .map(n => parseInt(n, 10))
        .filter(n => !isNaN(n) && ALLERGY_MAP[n]);
    }

    name = name.replace(/\*/g, ' · ').trim();

    const allergyNames = allergies.map(n => ALLERGY_MAP[n] || `${n}번`);
    const isPopular = POPULAR_KEYWORDS.some(kw => name.includes(kw));

    return {
      name,
      allergies,
      allergyNames,
      isPopular
    };
  });
}

function getDayOfWeekKorean(dateStr: string): string {
  const y = parseInt(dateStr.substring(0, 4), 10);
  const m = parseInt(dateStr.substring(4, 6), 10) - 1;
  const d = parseInt(dateStr.substring(6, 8), 10);
  const date = new Date(y, m, d);
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  return days[date.getDay()];
}

function formatDateKorean(dateStr: string): string {
  const y = dateStr.substring(0, 4);
  const m = parseInt(dateStr.substring(4, 6), 10);
  const d = parseInt(dateStr.substring(6, 8), 10);
  const day = getDayOfWeekKorean(dateStr);
  return `${y}년 ${m}월 ${d}일 (${day})`;
}

export async function fetchDailyMeals(dateYmd: string): Promise<DailyMealResponse> {
  const url = `${NEIS_API_BASE}?Type=json&ATPT_OFCDC_SC_CODE=${ATPT_OFCDC_SC_CODE}&SD_SCHUL_CODE=${SD_SCHUL_CODE}&MLSV_YMD=${dateYmd}`;

  let lunch: MealDetail | null = null;
  let dinner: MealDetail | null = null;

  try {
    const res = await fetch(url, {
      next: { revalidate: 3600 }
    });
    const data = await res.json();

    if (data?.mealServiceDietInfo?.[1]?.row) {
      const rows = data.mealServiceDietInfo[1].row;

      for (const row of rows) {
        const dishes = parseDishString(row.DDISH_NM || '');
        const detail: MealDetail = {
          typeCode: row.MMEAL_SC_CODE as '1' | '2' | '3',
          typeName: row.MMEAL_SC_NM || (row.MMEAL_SC_CODE === '2' ? '중식' : '석식'),
          dishes,
          calories: row.CAL_INFO || '',
          nutrition: (row.NTR_INFO || '').replace(/<br\s*\/?>/g, ', '),
          origin: (row.ORPLC_INFO || '').replace(/<br\s*\/?>/g, ', ')
        };

        if (row.MMEAL_SC_CODE === '2') {
          lunch = detail;
        } else if (row.MMEAL_SC_CODE === '3') {
          dinner = detail;
        }
      }
    }
  } catch (error) {
    console.error('Failed to fetch meal data:', error);
  }

  return {
    date: dateYmd,
    formattedDate: formatDateKorean(dateYmd),
    dayOfWeek: getDayOfWeekKorean(dateYmd),
    lunch,
    dinner,
    hasMeals: Boolean(lunch || dinner)
  };
}

export async function fetchRangeMeals(startYmd: string, endYmd: string): Promise<DailyMealResponse[]> {
  const url = `${NEIS_API_BASE}?Type=json&ATPT_OFCDC_SC_CODE=${ATPT_OFCDC_SC_CODE}&SD_SCHUL_CODE=${SD_SCHUL_CODE}&MLSV_FROM_YMD=${startYmd}&MLSV_TO_YMD=${endYmd}`;

  const mealsByDate: Record<string, { lunch: MealDetail | null; dinner: MealDetail | null }> = {};

  try {
    const res = await fetch(url, {
      next: { revalidate: 3600 }
    });
    const data = await res.json();

    if (data?.mealServiceDietInfo?.[1]?.row) {
      const rows = data.mealServiceDietInfo[1].row;

      for (const row of rows) {
        const date = row.MLSV_YMD;
        if (!mealsByDate[date]) {
          mealsByDate[date] = { lunch: null, dinner: null };
        }

        const dishes = parseDishString(row.DDISH_NM || '');
        const detail: MealDetail = {
          typeCode: row.MMEAL_SC_CODE as '1' | '2' | '3',
          typeName: row.MMEAL_SC_NM || (row.MMEAL_SC_CODE === '2' ? '중식' : '석식'),
          dishes,
          calories: row.CAL_INFO || '',
          nutrition: (row.NTR_INFO || '').replace(/<br\s*\/?>/g, ', '),
          origin: (row.ORPLC_INFO || '').replace(/<br\s*\/?>/g, ', ')
        };

        if (row.MMEAL_SC_CODE === '2') {
          mealsByDate[date].lunch = detail;
        } else if (row.MMEAL_SC_CODE === '3') {
          mealsByDate[date].dinner = detail;
        }
      }
    }
  } catch (error) {
    console.error('Failed to fetch range meals:', error);
  }

  const result: DailyMealResponse[] = [];
  const start = new Date(
    parseInt(startYmd.substring(0, 4), 10),
    parseInt(startYmd.substring(4, 6), 10) - 1,
    parseInt(startYmd.substring(6, 8), 10)
  );
  const end = new Date(
    parseInt(endYmd.substring(0, 4), 10),
    parseInt(endYmd.substring(4, 6), 10) - 1,
    parseInt(endYmd.substring(6, 8), 10)
  );

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const currYmd = `${yyyy}${mm}${dd}`;

    const dateMeals = mealsByDate[currYmd] || { lunch: null, dinner: null };
    result.push({
      date: currYmd,
      formattedDate: formatDateKorean(currYmd),
      dayOfWeek: getDayOfWeekKorean(currYmd),
      lunch: dateMeals.lunch,
      dinner: dateMeals.dinner,
      hasMeals: Boolean(dateMeals.lunch || dateMeals.dinner)
    });
  }

  return result;
}
