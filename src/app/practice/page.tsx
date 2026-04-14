'use client';

import { useInterview } from '@/hooks/useInterview';
import QuestionConfig from '@/components/practice/QuestionConfig';
import QuestionDisplay from '@/components/practice/QuestionDisplay';
import AnswerToggle from '@/components/practice/AnswerToggle';
import AnswerFreeForm from '@/components/practice/AnswerFreeForm';
import AnswerMultipleChoice from '@/components/practice/AnswerMultipleChoice';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import ScoreBadge from '@/components/feedback/ScoreBadge';
import FeedbackCard from '@/components/feedback/FeedbackCard';
import StarBreakdown from '@/components/feedback/StarBreakdown';

export default function PracticePage() {
  const {
    state,
    setCategory,
    setDifficulty,
    setJobDescription,
    setAnswerMode,
    setAnswer,
    generateQuestion,
    submitAnswer,
    newQuestion,
    tryAgain,
  } = useInterview();

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Error Message */}
      {state.error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          {state.error}
        </div>
      )}

      {/* Step 1: Configuration */}
      {state.step === 'config' && (
        <>
          {state.isLoading ? (
            <LoadingSpinner message="Generating your interview question..." />
          ) : (
            <QuestionConfig
              category={state.category}
              difficulty={state.difficulty}
              jobDescription={state.jobDescription}
              onCategoryChange={setCategory}
              onDifficultyChange={setDifficulty}
              onJobDescriptionChange={setJobDescription}
              onGenerate={generateQuestion}
              isLoading={state.isLoading}
            />
          )}
        </>
      )}

      {/* Step 2: Answering */}
      {state.step === 'answering' && state.currentQuestion && (
        <div className="space-y-6">
          <QuestionDisplay
            question={state.currentQuestion.question}
            context={state.currentQuestion.context}
            category={state.currentQuestion.category}
            difficulty={state.currentQuestion.difficulty}
          />

          <AnswerToggle mode={state.answerMode} onChange={setAnswerMode} />

          {state.answerMode === 'free-form' ? (
            <AnswerFreeForm
              value={state.answer}
              onChange={setAnswer}
              category={state.currentQuestion.category}
            />
          ) : (
            <AnswerMultipleChoice
              options={state.currentQuestion.multipleChoiceOptions}
              selected={state.answer}
              onChange={setAnswer}
            />
          )}

          {state.isLoading ? (
            <LoadingSpinner message="Analyzing your answer..." />
          ) : (
            <div className="flex gap-3">
              <Button variant="secondary" onClick={newQuestion} className="flex-1">
                Back
              </Button>
              <Button
                onClick={submitAnswer}
                disabled={!state.answer}
                className="flex-1"
              >
                Submit Answer
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Step 3: Feedback */}
      {state.step === 'feedback' && state.feedback && state.currentQuestion && (
        <div className="space-y-6">
          <QuestionDisplay
            question={state.currentQuestion.question}
            context={state.currentQuestion.context}
            category={state.currentQuestion.category}
            difficulty={state.currentQuestion.difficulty}
          />

          {/* Your Answer */}
          <Card>
            <h3 className="text-sm font-medium text-gray-500 mb-2">Your Answer</h3>
            <p className="text-sm text-gray-900">
              {state.answerMode === 'free-form'
                ? state.answer
                : `Option ${state.answer}: ${state.currentQuestion.multipleChoiceOptions.find((o) => o.id === state.answer)?.text}`}
            </p>
          </Card>

          {/* Score */}
          <div className="flex justify-center py-4">
            <ScoreBadge score={state.feedback.overallScore} />
          </div>

          {/* Strengths & Improvements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FeedbackCard type="strengths" items={state.feedback.strengths} />
            <FeedbackCard type="improvements" items={state.feedback.improvements} />
          </div>

          {/* STAR Breakdown */}
          {state.feedback.starEvaluation && (
            <StarBreakdown evaluation={state.feedback.starEvaluation} />
          )}

          {/* Detailed Analysis */}
          <Card>
            <h3 className="font-semibold text-gray-900 mb-3">Detailed Analysis</h3>
            <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
              {state.feedback.detailedAnalysis}
            </p>
          </Card>

          {/* Suggested Answer */}
          <Card className="border-l-4 border-l-indigo-500 bg-indigo-50/50">
            <h3 className="font-semibold text-gray-900 mb-3">Model Answer</h3>
            <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
              {state.feedback.suggestedAnswer}
            </p>
          </Card>

          {/* Actions */}
          <div className="flex gap-3">
            <Button variant="secondary" onClick={tryAgain} className="flex-1">
              Try Again
            </Button>
            <Button onClick={newQuestion} className="flex-1">
              New Question
            </Button>
          </div>
        </div>
      )}
    </main>
  );
}
