export const ALLERGY_MAP: Record<number, string> = {
  1: '난류(계란)',
  2: '우유',
  3: '메밀',
  4: '땅콩',
  5: '대두(콩)',
  6: '밀',
  7: '고등어',
  8: '게',
  9: '새우',
  10: '돼지고기',
  11: '복숭아',
  12: '토마토',
  13: '아황산류',
  14: '호두',
  15: '닭고기',
  16: '쇠고기',
  17: '오징어',
  18: '조개류(굴/전복/홍합)',
  19: '잣',
};

export interface DishItem {
  name: string;
  allergies: number[];
  allergyNames: string[];
  isPopular?: boolean;
}

export interface MealDetail {
  typeCode: '1' | '2' | '3'; // 1: 조식, 2: 중식, 3: 석식
  typeName: string;
  dishes: DishItem[];
  calories: string;
  nutrition: string;
  origin: string;
}

export interface DailyMealResponse {
  date: string; // YYYYMMDD
  formattedDate: string; // 2026년 8월 19일 (수)
  dayOfWeek: string;
  lunch: MealDetail | null;
  dinner: MealDetail | null;
  hasMeals: boolean;
}

export interface WeeklyMealResponse {
  startDate: string;
  endDate: string;
  days: DailyMealResponse[];
}
