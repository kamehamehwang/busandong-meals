'use client';

import React, { useState } from 'react';
import { DailyMealResponse } from '@/types/meal';
import { X, Copy, Check, Share2 } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  dailyData: DailyMealResponse | null;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  dailyData,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !dailyData) return null;

  const generateShareText = () => {
    let text = `🍱 [부산동고 급식] ${dailyData.formattedDate}\\n\\n`;

    if (dailyData.lunch && dailyData.lunch.dishes.length > 0) {
      text += `☀️ [중식 (점심)]\\n`;
      text += dailyData.lunch.dishes.map((d) => `• ${d.name}`).join('\\n');
      text += `\\n(${dailyData.lunch.calories})\\n\\n`;
    }

    if (dailyData.dinner && dailyData.dinner.dishes.length > 0) {
      text += `🌙 [석식 (저녁)]\\n`;
      text += dailyData.dinner.dishes.map((d) => `• ${d.name}`).join('\\n');
      text += `\\n(${dailyData.dinner.calories})\\n\\n`;
    }

    if (!dailyData.hasMeals) {
      text += `등록된 급식 일정이 없습니다.\\n\\n`;
    }

    text += `👉 부산동고 급식 웹앱에서 매일 확인하세요!`;
    return text.replace(/\\n/g, '\n');
  };

  const shareText = generateShareText();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `부산동고 급식 (${dailyData.formattedDate})`,
          text: shareText,
        });
      } catch (err) {
        console.log('Share canceled', err);
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <Share2 className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              식단 공유하기
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 텍스트 미리보기 박스 */}
        <pre className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed max-h-56 overflow-y-auto border border-slate-200 dark:border-slate-700">
          {shareText}
        </pre>

        <div className="flex items-center gap-2 pt-2">
          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            {copied ? '복사 완료!' : '텍스트 복사'}
          </button>

          <button
            type="button"
            onClick={handleNativeShare}
            className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/20 transition-all"
          >
            <Share2 className="w-4 h-4" />
            공유하기
          </button>
        </div>
      </div>
    </div>
  );
};
