'use client';

import React from 'react';
import { ALLERGY_MAP } from '@/types/meal';
import { X, ShieldAlert, Check, RotateCcw } from 'lucide-react';

interface AllergyModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedAllergies: number[];
  onChangeAllergies: (allergies: number[]) => void;
}

export const AllergyModal: React.FC<AllergyModalProps> = ({
  isOpen,
  onClose,
  selectedAllergies,
  onChangeAllergies,
}) => {
  if (!isOpen) return null;

  const toggleAllergy = (code: number) => {
    if (selectedAllergies.includes(code)) {
      onChangeAllergies(selectedAllergies.filter((c) => c !== code));
    } else {
      onChangeAllergies([...selectedAllergies, code]);
    }
  };

  const handleReset = () => {
    onChangeAllergies([]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800 space-y-5">
        {/* 모달 헤더 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                알레르기 안심 설정
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                선택한 성분이 포함된 메뉴에 경고를 띄웁니다
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 19개 알레르기 그리드 선택창 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[50vh] overflow-y-auto pr-1">
          {Object.entries(ALLERGY_MAP).map(([codeStr, name]) => {
            const code = Number(codeStr);
            const isSelected = selectedAllergies.includes(code);

            return (
              <button
                key={code}
                type="button"
                onClick={() => toggleAllergy(code)}
                className={`p-2.5 rounded-xl text-xs font-semibold flex items-center justify-between border transition-all ${
                  isSelected
                    ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-400 dark:border-amber-600 text-amber-900 dark:text-amber-200 shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                }`}
              >
                <span>
                  {code}. {name}
                </span>
                {isSelected && (
                  <Check className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                )}
              </button>
            );
          })}
        </div>

        {/* 하단 액션 버튼 */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-semibold text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 flex items-center gap-1 px-3 py-2 rounded-xl transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            초기화
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-500/20 transition-all"
          >
            설정 완료 ({selectedAllergies.length}개 선택됨)
          </button>
        </div>
      </div>
    </div>
  );
};
