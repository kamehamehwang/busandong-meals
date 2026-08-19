'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { format, startOfWeek, endOfWeek, addDays } from 'date-fns';
import { Header } from '@/components/Header';
import { DateNavigator } from '@/components/DateNavigator';
import { MealCard } from '@/components/MealCard';
import { WeeklyView } from '@/components/WeeklyView';
import { AllergyModal } from '@/components/AllergyModal';
import { ShareModal } from '@/components/ShareModal';
import { DailyMealResponse } from '@/types/meal';
import { Sparkles, UtensilsCrossed, School, Info } from 'lucide-react';

export default function Home() {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [viewMode, setViewMode] = useState<'daily' | 'weekly'>('daily');
  const [dailyData, setDailyData] = useState<DailyMealResponse | null>(null);
  const [weeklyDays, setWeeklyDays] = useState<DailyMealResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [userAllergies, setUserAllergies] = useState<number[]>([]);
  const [isAllergyModalOpen, setIsAllergyModalOpen] = useState<boolean>(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false);

  // 로컬스토리지에서 알레르기 설정 불러오기
  useEffect(() => {
    try {
      const saved = localStorage.getItem('bd_user_allergies');
      if (saved) {
        setUserAllergies(JSON.parse(saved));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  // 알레르기 설정 변경 및 로컬스토리지 저장
  const handleAllergiesChange = (newAllergies: number[]) => {
    setUserAllergies(newAllergies);
    try {
      localStorage.setItem('bd_user_allergies', JSON.stringify(newAllergies));
    } catch (e) {
      console.error(e);
    }
  };

  // 일간 데이터 불러오기
  const loadDailyMeal = useCallback(async (date: Date) => {
    setLoading(true);
    const dateYmd = format(date, 'yyyyMMdd');
    try {
      const res = await fetch(`/api/meals?date=${dateYmd}`);
      const data: DailyMealResponse = await res.json();
      setDailyData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // 주간 데이터 불러오기 (월~금 기준)
  const loadWeeklyMeals = useCallback(async (date: Date) => {
    setLoading(true);
    const monday = startOfWeek(date, { weekStartsOn: 1 });
    const friday = addDays(monday, 4);
    const startYmd = format(monday, 'yyyyMMdd');
    const endYmd = format(friday, 'yyyyMMdd');

    try {
      const res = await fetch(`/api/meals/week?startDate=${startYmd}&endDate=${endYmd}`);
      const data = await res.json();
      if (data?.days) {
        setWeeklyDays(data.days);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (viewMode === 'daily') {
      loadDailyMeal(currentDate);
    } else {
      loadWeeklyMeals(currentDate);
    }
  }, [currentDate, viewMode, loadDailyMeal, loadWeeklyMeals]);

  const handleSelectDateFromWeekly = (dateYmd: string) => {
    const y = parseInt(dateYmd.substring(0, 4), 10);
    const m = parseInt(dateYmd.substring(4, 6), 10) - 1;
    const d = parseInt(dateYmd.substring(6, 8), 10);
    setCurrentDate(new Date(y, m, d));
    setViewMode('daily');
  };

  return (
    <div className="min-h-screen bg-slate-100/60 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans pb-16 transition-colors">
      {/* 고정 상단 네비게이션 */}
      <Header
        viewMode={viewMode}
        setViewMode={setViewMode}
        onOpenAllergyModal={() => setIsAllergyModalOpen(true)}
        onOpenShareModal={() => setIsShareModalOpen(true)}
        userAllergiesCount={userAllergies.length}
      />

      {/* 메인 컨테이너 */}
      <main className="max-w-2xl mx-auto px-4 pt-4 space-y-4">
        {/* SEO용 히든 H1 및 인트로 */}
        <section className="sr-only">
          <h2>부산광역시 부산동고등학교 급식 메뉴 식단표 실시간 조회</h2>
          <p>
            부산동고등학교(부산동고) 학생과 학부모를 위한 공식 나이스(NEIS) 연동 매일 중식(점심), 석식(저녁) 급식 메뉴, 칼로리, 알레르기 유발 정보 및 주간 식단표 안내 서비스입니다.
          </p>
        </section>

        {/* 날짜 선택 네비게이터 (일간 모드일 때) */}
        {viewMode === 'daily' && (
          <DateNavigator
            currentDate={currentDate}
            onDateChange={setCurrentDate}
            onGoToday={() => setCurrentDate(new Date())}
          />
        )}

        {/* 주간 헤더 안내 (주간 모드일 때) */}
        {viewMode === 'weekly' && (
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-4 text-white shadow-md flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-blue-200">주간 식단표</span>
              <h2 className="text-base font-bold">
                부산동고 이번 주 월~금 급식 모아보기
              </h2>
            </div>
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
              <UtensilsCrossed className="w-5 h-5 text-white" />
            </div>
          </div>
        )}

        {/* 본문 뷰 렌더링 */}
        {viewMode === 'daily' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <MealCard
              type="lunch"
              meal={dailyData?.lunch || null}
              userAllergies={userAllergies}
              isLoading={loading}
            />
            <MealCard
              type="dinner"
              meal={dailyData?.dinner || null}
              userAllergies={userAllergies}
              isLoading={loading}
            />
          </div>
        ) : (
          <WeeklyView
            days={weeklyDays}
            userAllergies={userAllergies}
            isLoading={loading}
            onSelectDate={handleSelectDateFromWeekly}
          />
        )}

        {/* 하단 팁 및 안내 */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 space-y-1.5 leading-relaxed">
          <div className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300">
            <Sparkles className="w-4 h-4 text-amber-500" />
            알아두면 유용한 팁
          </div>
          <p>
            • 메뉴 옆 번호는 알레르기 유발 식품 번호입니다. 터치하면 성분명을 확인할 수 있습니다.
          </p>
          <p>
            • 🔥 아이콘은 학생들이 좋아하는 인기 메뉴에 자동으로 표시됩니다.
          </p>
          <p>
            • 상단 방패 아이콘을 눌러 나의 알레르기를 등록해두면 위험 메뉴에 ⚠️ 경고가 표시됩니다.
          </p>
        </div>

        {/* 학교 및 공공데이터 출처 안내 (SEO 및 신뢰성) */}
        <footer className="pt-2 text-center text-xs text-slate-400 dark:text-slate-600 space-y-1">
          <p className="flex items-center justify-center gap-1">
            <School className="w-3.5 h-3.5" />
            부산광역시 부산진구 동성로30번길 36 · 부산동고등학교
          </p>
          <p>
            본 서비스는 교육부 나이스(NEIS) 오픈 API 공공데이터를 기반으로 제공됩니다.
          </p>
        </footer>
      </main>

      {/* 모달들 */}
      <AllergyModal
        isOpen={isAllergyModalOpen}
        onClose={() => setIsAllergyModalOpen(false)}
        selectedAllergies={userAllergies}
        onChangeAllergies={handleAllergiesChange}
      />

      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        dailyData={dailyData}
      />
    </div>
  );
}
