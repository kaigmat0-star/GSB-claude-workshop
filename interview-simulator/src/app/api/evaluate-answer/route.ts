import anthropic from '@/lib/anthropic';
import { buildEvaluationPrompt, safeParseJSON } from '@/lib/prompts';
import { Feedback } from '@/lib/types';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { question, category, difficulty, answerMode, answer, multipleChoiceOptions, jobDescription } = body;

    if (!question || !category || !difficulty || !answerMode || !answer) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const { systemMessage, userMessage } = buildEvaluationPrompt({
      question,
      category,
      difficulty,
      answerMode,
      answer,
      multipleChoiceOptions,
      jobDescription,
    });

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2048,
      system: systemMessage,
      messages: [{ role: 'user', content: userMessage }],
    });

    const text = response.content[0].type === 'text' ? response.content[0].text : '';
    const parsed = safeParseJSON(text) as Feedback;

    return Response.json(parsed);
  } catch (error) {
    console.error('Failed to evaluate answer:', error);
    return Response.json({ error: 'Failed to evaluate answer' }, { status: 500 });
  }
}
