import Card from '@/components/ui/Card';
import { QuestionCategory, Difficulty } from '@/lib/types';

interface QuestionDisplayProps {
  question: string;
  context?: string | null;
  category: QuestionCategory;
  difficulty: Difficulty;
}

const categoryLabels: Record<QuestionCategory, string> = {
  behavioral: 'Behavioral (STAR)',
  case: 'Case / Open-Ended',
  situational: 'Situational Judgment',
};

const difficultyColors: Record<Difficulty, string> = {
  easy: 'bg-green-100 text-green-700',
  medium: 'bg-yellow-100 text-yellow-700',
  hard: 'bg-red-100 text-red-700',
};

export default function QuestionDisplay({ question, context, category, difficulty }: QuestionDisplayProps) {
  return (
    <Card className="border-l-4 border-l-indigo-600">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-700">
          {categoryLabels[category]}
        </span>
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${difficultyColors[difficulty]}`}>
          {difficulty}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-gray-900 leading-relaxed">{question}</h3>
      {context && <p className="mt-2 text-sm text-gray-500 italic">{context}</p>}
    </Card>
  );
}
