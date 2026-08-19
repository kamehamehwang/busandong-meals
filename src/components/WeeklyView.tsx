'use client';

import React from 'react';
import { DailyMealResponse } from '@/types/meal';
import { Flame, Sun, Moon, AlertTriangle } from 'lucide-react';

interface WeeklyViewProps {
  days: DailyMealResponse[];
  userAllergies: number[];
  isLoading: boolean;
  onSelectDate: (dateYmd: string) => void;
}

export const WeeklyView: React.FC<WeeklyViewProps> = ({
  days,
  userAllergies,
  isLoading,
  onSelectDate,
}) => {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="bg-white dark:bg-slate-900 rounded-3xl p-5 shadow-sm border border-slate-200/80 dark:border-slate-800 animate-pulse space-y-3"
          >
            <div className="h-6 w-32 bg-slate-200 dark:bg-slate-800 rounded-lg" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="h-20 bg-slate-100 dark:bg-slate-800/50 rounded-2xl" />
              <div className="h-20 bg-slate-100 dark:bg-slate-800/50 rounded-2xl" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {days.map((day) => {
        const hasLunch = day.lunch && day.lunch.dishes.length > 0;
        const hasDinner = day.dinner && day.dinner.dishes.length > 0;

        return (
          <div
            key={day.date}
            onClick={() => onSelectDate(day.date)}
            className="bg-white dark:bg-slate-900 rounded-3xl p-5 shadow-sm border border-slate-200/80 dark:border-slate-800 cursor-pointer hover:border-blue-400 dark:hover:border-blue-600 transition-all space-y-3"
          >
            {/* 요일 및 날짜 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  {day.formattedDate}
                </span>
                {!day.hasMeals && (
                  <span className="text-[10px] text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full font-medium">
                    급식 없음
                  </span>
                )}
              </div>
              <span className="text-xs text-blue-600 dark:text-blue-400 font-semibold">
                자세히 보기 →
              </span>
            </div>

            {/* 중식 & 석식 간이 카드 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* 중식 */}
              <div className="bg-amber-50/50 dark:bg-slate-800/40 p-3 rounded-2xl border border-amber-100 dark:border-slate-700/50">
                <div className="flex items-center gap-1.5 mb-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                  중식 (점심)
                </div>
                {hasLunch ? (
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                    {day.lunch?.dishes.map((d) => d.name).join(', ')}
                  </p>
                ) : (
                  <p className="text-xs text-slate-400">식단 없음</p>
                )}
              </div>

              {/* 석식 */}
              <div className="bg-indigo-50/50 dark:bg-slate-800/40 p-3 rounded-2xl border border-indigo-100 dark:border-slate-700/50">
                <div className="flex items-center gap-1.5 mb-1.5 text-xs font-bold text-indigo-800 dark:text-indigo-300">
                  <Moon className="w-3.5 h-3.5 text-indigo-500" />
                  석식 (저녁)
                </div>
                {hasDinner ? (
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                    {day.dinner?.dishes.map((d) => d.name).join(', ')}
                  </p>
                ) : (
                  <p className="text-xs text-slate-400">식단 없음</p>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
