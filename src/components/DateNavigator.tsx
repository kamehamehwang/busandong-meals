'use client';

import React from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, RotateCcw } from 'lucide-react';
import { format, addDays, isSameDay } from 'date-fns';
import { ko } from 'date-fns/locale';

interface DateNavigatorProps {
  currentDate: Date;
  onDateChange: (newDate: Date) => void;
  onGoToday: () => void;
}

export const DateNavigator: React.FC<DateNavigatorProps> = ({
  currentDate,
  onDateChange,
  onGoToday,
}) => {
  const isToday = isSameDay(currentDate, new Date());

  const handlePrevDay = () => onDateChange(addDays(currentDate, -1));
  const handleNextDay = () => onDateChange(addDays(currentDate, 1));

  const handleNativeDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value) {
      const [year, month, day] = e.target.value.split('-').map(Number);
      onDateChange(new Date(year, month - 1, day));
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
      {/* 날짜 표시 */}
      <div className="flex items-center gap-2.5 w-full sm:w-auto justify-between sm:justify-start">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <CalendarIcon className="w-4 h-4" />
          </div>
          <div>
            <div className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              {format(currentDate, 'yyyy년 M월 d일 (EEE)', { locale: ko })}
              {isToday && (
                <span className="bg-blue-600 text-white text-[11px] font-semibold px-2 py-0.5 rounded-full">
                  오늘
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400">
              {format(currentDate, 'yyyy.MM.dd')}
            </p>
          </div>
        </div>

        {/* 날짜 선택 인풋 (숨김 레이블) */}
        <label className="relative cursor-pointer sm:hidden text-xs font-semibold px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-300">
          달력
          <input
            type="date"
            value={format(currentDate, 'yyyy-MM-dd')}
            onChange={handleNativeDateChange}
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
          />
        </label>
      </div>

      {/* 날짜 이동 버튼군 */}
      <div className="flex items-center gap-1.5 w-full sm:w-auto justify-end">
        <button
          onClick={handlePrevDay}
          className="flex-1 sm:flex-none px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition-all"
        >
          <ChevronLeft className="w-4 h-4" />
          이전날
        </button>

        {!isToday && (
          <button
            onClick={onGoToday}
            className="px-3 py-2 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 hover:bg-blue-100 rounded-xl text-xs font-bold flex items-center gap-1 transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            오늘로
          </button>
        )}

        <button
          onClick={handleNextDay}
          className="flex-1 sm:flex-none px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition-all"
        >
          다음날
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* 데스크탑용 날짜 피커 */}
        <label className="hidden sm:flex items-center justify-center p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl cursor-pointer relative transition-all" title="날짜 직접 선택">
          <CalendarIcon className="w-4 h-4" />
          <input
            type="date"
            value={format(currentDate, 'yyyy-MM-dd')}
            onChange={handleNativeDateChange}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
        </label>
      </div>
    </div>
  );
};
