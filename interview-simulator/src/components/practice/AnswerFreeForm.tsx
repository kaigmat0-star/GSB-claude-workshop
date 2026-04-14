'use client';

import { QuestionCategory } from '@/lib/types';

interface AnswerFreeFormProps {
  value: string;
  onChange: (value: string) => void;
  category: QuestionCategory;
}

const placeholders: Record<QuestionCategory, string> = {
  behavioral:
    'Structure your answer using the STAR method:\n\nSituation: Set the context...\nTask: Describe your responsibility...\nAction: Explain what you did...\nResult: Share the outcome...',
  case: 'Walk through your analysis step by step. Consider the key factors, trade-offs, and your recommended approach...',
  situational:
    'Describe how you would handle this situation. Explain your reasoning and the steps you would take...',
};

export default function AnswerFreeForm({ value, onChange, category }: AnswerFreeFormProps) {
  return (
    <div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholders[category]}
        rows={8}
        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none leading-relaxed"
      />
      <p className="text-xs text-gray-400 mt-1 text-right">{value.length} characters</p>
    </div>
  );
}
