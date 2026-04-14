'use client';

import { QuestionCategory, Difficulty } from '@/lib/types';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

interface QuestionConfigProps {
  category: QuestionCategory;
  difficulty: Difficulty;
  jobDescription: string;
  onCategoryChange: (category: QuestionCategory) => void;
  onDifficultyChange: (difficulty: Difficulty) => void;
  onJobDescriptionChange: (jd: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

const categories: { value: QuestionCategory; label: string; description: string }[] = [
  { value: 'behavioral', label: 'Behavioral (STAR)', description: 'Past experience questions using the STAR method' },
  { value: 'case', label: 'Case / Open-Ended', description: 'Analytical and problem-solving scenarios' },
  { value: 'situational', label: 'Situational Judgment', description: 'Hypothetical workplace scenarios' },
];

const difficulties: { value: Difficulty; label: string }[] = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];

export default function QuestionConfig({
  category,
  difficulty,
  jobDescription,
  onCategoryChange,
  onDifficultyChange,
  onJobDescriptionChange,
  onGenerate,
  isLoading,
}: QuestionConfigProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Configure Your Practice</h2>
        <p className="mt-1 text-gray-600">Choose your question type and difficulty to get started.</p>
      </div>

      {/* Category Selection */}
      <Card>
        <label className="block text-sm font-medium text-gray-700 mb-3">Question Type</label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => onCategoryChange(cat.value)}
              className={`text-left p-4 rounded-lg border-2 transition-all ${
                category === cat.value
                  ? 'border-indigo-600 bg-indigo-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <span className="block font-medium text-gray-900 text-sm">{cat.label}</span>
              <span className="block text-xs text-gray-500 mt-1">{cat.description}</span>
            </button>
          ))}
        </div>
      </Card>

      {/* Difficulty Selection */}
      <Card>
        <label className="block text-sm font-medium text-gray-700 mb-3">Difficulty Level</label>
        <div className="flex gap-3">
          {difficulties.map((diff) => (
            <button
              key={diff.value}
              onClick={() => onDifficultyChange(diff.value)}
              className={`flex-1 py-2.5 px-4 rounded-lg border-2 text-sm font-medium transition-all ${
                difficulty === diff.value
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 text-gray-600 hover:border-gray-300'
              }`}
            >
              {diff.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Job Description */}
      <Card>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Job Description <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <p className="text-xs text-gray-500 mb-3">
          Paste a job description to get questions tailored to a specific role.
        </p>
        <textarea
          value={jobDescription}
          onChange={(e) => onJobDescriptionChange(e.target.value)}
          placeholder="Paste job description text here..."
          maxLength={3000}
          rows={4}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
        />
        <p className="text-xs text-gray-400 mt-1 text-right">{jobDescription.length}/3000</p>
      </Card>

      <Button size="lg" onClick={onGenerate} disabled={isLoading} className="w-full">
        {isLoading ? 'Generating Question...' : 'Generate Question'}
      </Button>
    </div>
  );
}
