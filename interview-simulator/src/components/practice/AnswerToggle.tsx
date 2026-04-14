'use client';

import { AnswerMode } from '@/lib/types';

interface AnswerToggleProps {
  mode: AnswerMode;
  onChange: (mode: AnswerMode) => void;
}

export default function AnswerToggle({ mode, onChange }: AnswerToggleProps) {
  return (
    <div className="flex bg-gray-100 rounded-lg p-1">
      <button
        onClick={() => onChange('free-form')}
        className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-all ${
          mode === 'free-form'
            ? 'bg-white text-gray-900 shadow-sm'
            : 'text-gray-500 hover:text-gray-700'
        }`}
      >
        Write My Answer
      </button>
      <button
        onClick={() => onChange('multiple-choice')}
        className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-all ${
          mode === 'multiple-choice'
            ? 'bg-white text-gray-900 shadow-sm'
            : 'text-gray-500 hover:text-gray-700'
        }`}
      >
        Multiple Choice
      </button>
    </div>
  );
}
