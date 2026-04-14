'use client';

import { MultipleChoiceOption } from '@/lib/types';

interface AnswerMultipleChoiceProps {
  options: MultipleChoiceOption[];
  selected: string;
  onChange: (id: string) => void;
}

export default function AnswerMultipleChoice({ options, selected, onChange }: AnswerMultipleChoiceProps) {
  return (
    <div className="space-y-3">
      {options.map((option) => (
        <button
          key={option.id}
          onClick={() => onChange(option.id)}
          className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
            selected === option.id
              ? 'border-indigo-600 bg-indigo-50'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <div className="flex items-start gap-3">
            <span
              className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm font-medium ${
                selected === option.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              {option.id}
            </span>
            <span className="text-sm text-gray-900 leading-relaxed">{option.text}</span>
          </div>
        </button>
      ))}
    </div>
  );
}
