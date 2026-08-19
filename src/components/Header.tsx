'use client';

import React from 'react';
import { Utensils, Calendar, ShieldAlert, Sparkles, Share2 } from 'lucide-react';

interface HeaderProps {
  viewMode: 'daily' | 'weekly';
  setViewMode: (mode: 'daily' | 'weekly') => void;
  onOpenAllergyModal: () => void;
  onOpenShareModal: () => void;
  userAllergiesCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  viewMode,
  setViewMode,
  onOpenAllergyModal,
  onOpenShareModal,
  userAllergiesCount
}) => {
  return (
    <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* 로고 & 타이틀 */}
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
            <Utensils className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg leading-tight">
                부산동고 급식
              </h1>
              <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                Live
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              오늘 뭐 나오지?
            </p>
          </div>
        </div>

        {/* 우측 컨트롤 버튼들 */}
        <div className="flex items-center gap-1.5">
          {/* 일간 / 주간 뷰 토글 */}
          <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold">
            <button
              onClick={() => setViewMode('daily')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                viewMode === 'daily'
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              오늘
            </button>
            <button
              onClick={() => setViewMode('weekly')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                viewMode === 'weekly'
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              주간
            </button>
          </div>

          {/* 알레르기 설정 버튼 */}
          <button
            onClick={onOpenAllergyModal}
            className={`p-2 rounded-xl border transition-all relative ${
              userAllergiesCount > 0
                ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-700 text-amber-600 dark:text-amber-400'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
            }`}
            title="알레르기 안심 설정"
          >
            <ShieldAlert className="w-4 h-4" />
            {userAllergiesCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {userAllergiesCount}
              </span>
            )}
          </button>

          {/* 공유 버튼 */}
          <button
            onClick={onOpenShareModal}
            className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 transition-all"
            title="식단 공유하기"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
