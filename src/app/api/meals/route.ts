import { NextRequest, NextResponse } from 'next/server';
import { fetchDailyMeals } from '@/lib/neis';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const dateParam = searchParams.get('date');

  let targetDate = dateParam;
  if (!targetDate || !/^[0-9]{8}$/.test(targetDate)) {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    targetDate = `${yyyy}${mm}${dd}`;
  }

  try {
    const data = await fetchDailyMeals(targetDate);
    return NextResponse.json(data);
  } catch (error) {
    console.error('API meals error:', error);
    return NextResponse.json(
      { error: '급식 정보를 불러오는데 실패했습니다.' },
      { status: 500 }
    );
  }
}
