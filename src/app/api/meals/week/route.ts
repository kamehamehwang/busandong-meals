import { NextRequest, NextResponse } from 'next/server';
import { fetchRangeMeals } from '@/lib/neis';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const start = searchParams.get('startDate');
  const end = searchParams.get('endDate');

  if (!start || !end || !/^[0-9]{8}$/.test(start) || !/^[0-9]{8}$/.test(end)) {
    return NextResponse.json(
      { error: '유효한 startDate와 endDate(YYYYMMDD)가 필요합니다.' },
      { status: 400 }
    );
  }

  try {
    const days = await fetchRangeMeals(start, end);
    return NextResponse.json({
      startDate: start,
      endDate: end,
      days
    });
  } catch (error) {
    console.error('API week meals error:', error);
    return NextResponse.json(
      { error: '주간 급식 정보를 불러오는데 실패했습니다.' },
      { status: 500 }
    );
  }
}
