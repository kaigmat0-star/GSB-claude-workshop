import anthropic from '@/lib/anthropic';
import { buildQuestionPrompt, safeParseJSON } from '@/lib/prompts';
import { QuestionCategory, Difficulty, GeneratedQuestion } from '@/lib/types';

const VALID_CATEGORIES: QuestionCategory[] = ['behavioral', 'case', 'situational'];
const VALID_DIFFICULTIES: Difficulty[] = ['easy', 'medium', 'hard'];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { category, difficulty, jobDescription } = body;

    if (!VALID_CATEGORIES.includes(category) || !VALID_DIFFICULTIES.includes(difficulty)) {
      return Response.json({ error: 'Invalid category or difficulty' }, { status: 400 });
    }

    const { systemMessage, userMessage } = buildQuestionPrompt({
      category,
      difficulty,
      jobDescription,
    });

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: systemMessage,
      messages: [{ role: 'user', content: userMessage }],
    });

    const text = response.content[0].type === 'text' ? response.content[0].text : '';
    const parsed = safeParseJSON(text) as GeneratedQuestion;

    return Response.json({
      question: parsed.question,
      category,
      difficulty,
      context: parsed.context || null,
      multipleChoiceOptions: parsed.multipleChoiceOptions,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error('Failed to generate question:', message);
    return Response.json({ error: `Failed to generate question: ${message}` }, { status: 500 });
  }
}
