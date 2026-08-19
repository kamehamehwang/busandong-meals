'use client';

import React, { useState } from 'react';
import { MealDetail, ALLERGY_MAP } from '@/types/meal';
import { Sun, Moon, Flame, AlertTriangle, ChevronDown, ChevronUp, Info, Activity } from 'lucide-react';

interface MealCardProps {
  type: 'lunch' | 'dinner';
  meal: MealDetail | null;
  userAllergies: number[];
  isLoading?: boolean;
}

export const MealCard: React.FC<MealCardProps> = ({
  type,
  meal,
  userAllergies,
  isLoading = false
}) => {
  const [showNutrition, setShowNutrition] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const isLunch = type === 'lunch';
  const title = isLunch ? '중식 (점심)' : '석식 (저녁)';
  const themeColor = isLunch ? 'amber' : 'indigo';

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-200/80 dark:border-slate-800 animate-pulse space-y-4">
        <div className="flex items-center justify-between">
          <div className="h-6 w-24 bg-slate-200 dark:bg-slate-800 rounded-lg" />
          <div className="h-5 w-16 bg-slate-200 dark:bg-slate-800 rounded-lg" />
        </div>
        <div className="space-y-2.5 pt-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-5 bg-slate-100 dark:bg-slate-800/60 rounded-md w-full" />
          ))}
        </div>
      </div>
    );
  }

  // 급식이 없는 경우 (주말, 공휴일, 방학 등)
  if (!meal || meal.dishes.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-200/80 dark:border-slate-800 transition-all">
        <div className="flex items-center gap-2.5 mb-4">
          <div
            className={`w-9 h-9 rounded-2xl flex items-center justify-center ${
              isLunch
                ? 'bg-amber-100 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400'
                : 'bg-indigo-100 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400'
            }`}
          >
            {isLunch ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </div>
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-200 text-base">{title}</h3>
            <span className="text-xs text-slate-400">식단 정보 없음</span>
          </div>
        </div>

        <div className="py-8 text-center bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {isLunch ? '🍽️ 점심' : '🌙 저녁'} 급식 일정이 없습니다.
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
            (주말, 공휴일 또는 방학)
          </p>
        </div>
      </div>
    );
  }

  // 사용자 알레르기 충돌 여부 확인
  const hasUserAllergyRisk = meal.dishes.some((dish) =>
    dish.allergies.some((code) => userAllergies.includes(code))
  );

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-200/80 dark:border-slate-800 relative overflow-hidden transition-all hover:shadow-md">
      {/* 상단 헤더 */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-2xl flex items-center justify-center shadow-inner ${
              isLunch
                ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-white'
                : 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white'
            }`}
          >
            {isLunch ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-slate-900 dark:text-white text-lg">{title}</h3>
              {hasUserAllergyRisk && (
                <span className="flex items-center gap-1 bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 text-[11px] font-bold px-2 py-0.5 rounded-full border border-rose-200 dark:border-rose-800 animate-pulse">
                  <AlertTriangle className="w-3 h-3" />
                  알레르기 주의
                </span>
              )}
            </div>
            {meal.calories && (
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                🔥 {meal.calories}
              </span>
            )}
          </div>
        </div>

        {/* 영양/원산지 토글 버튼 */}
        <button
          onClick={() => setShowNutrition(!showNutrition)}
          className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-all"
        >
          <Activity className="w-3.5 h-3.5" />
          상세정보
          {showNutrition ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* 메뉴 리스트 */}
      <ul className="space-y-2.5">
        {meal.dishes.map((dish, idx) => {
          const isDishAllergyRisk = dish.allergies.some((code) =>
            userAllergies.includes(code)
          );

          return (
            <li
              key={idx}
              className={`p-3 rounded-2xl flex flex-wrap items-center justify-between gap-2 transition-all ${
                isDishAllergyRisk
                  ? 'bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50'
                  : 'bg-slate-50/80 dark:bg-slate-800/40 hover:bg-slate-100/80 dark:hover:bg-slate-800/70'
              }`}
            >
              {/* 메뉴 이름 & 인기 태그 */}
              <div className="flex items-center gap-2 min-w-0">
                {dish.isPopular && (
                  <span className="flex-shrink-0 bg-orange-100 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 p-1 rounded-lg" title="인기 메뉴">
                    <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
                  </span>
                )}
                <span
                  className={`font-semibold text-sm ${
                    isDishAllergyRisk
                      ? 'text-rose-700 dark:text-rose-300 font-bold'
                      : 'text-slate-800 dark:text-slate-100'
                  }`}
                >
                  {dish.name}
                </span>
                {isDishAllergyRisk && (
                  <span className="text-[11px] font-bold text-rose-600 dark:text-rose-400 bg-rose-100 dark:bg-rose-900/60 px-1.5 py-0.5 rounded-md">
                    ⚠️ 주의
                  </span>
                )}
              </div>

              {/* 알레르기 태그들 */}
              {dish.allergies.length > 0 && (
                <div className="flex items-center gap-1 flex-wrap">
                  {dish.allergies.map((code) => {
                    const isUserAllergy = userAllergies.includes(code);
                    const allergyName = ALLERGY_MAP[code] || `${code}번`;
                    const tooltipKey = `${dish.name}-${code}`;

                    return (
                      <div key={code} className="relative">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveTooltip(activeTooltip === tooltipKey ? null : tooltipKey)
                          }
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md transition-all ${
                            isUserAllergy
                              ? 'bg-rose-500 text-white shadow-sm'
                              : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-300'
                          }`}
                          title={allergyName}
                        >
                          {code}
                        </button>

                        {/* 클릭 시 툴팁 */}
                        {activeTooltip === tooltipKey && (
                          <div className="absolute right-0 bottom-full mb-1.5 z-20 whitespace-nowrap bg-slate-900 text-white text-[11px] font-medium px-2 py-1 rounded-lg shadow-lg">
                            {code}. {allergyName}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {/* 영양정보 및 원산지 펼침 섹션 */}
      {showNutrition && (
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs space-y-3 text-slate-500 dark:text-slate-400">
          {meal.nutrition && (
            <div>
              <span className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                📊 영양 정보
              </span>
              <p className="leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl">
                {meal.nutrition}
              </p>
            </div>
          )}
          {meal.origin && (
            <div>
              <span className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                🥩 원산지 정보
              </span>
              <p className="leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl">
                {meal.origin}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
