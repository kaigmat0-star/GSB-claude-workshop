import { QuestionConfig, AnswerSubmission } from './types';

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  behavioral:
    'Ask about past experiences. The question should naturally invite a STAR-format response (Situation, Task, Action, Result).',
  case: 'Present an open-ended business or technical scenario requiring analytical thinking and structured problem-solving.',
  situational:
    'Describe a hypothetical workplace scenario and ask how the candidate would handle it.',
};

const DIFFICULTY_DESCRIPTIONS: Record<string, string> = {
  easy: 'Straightforward scenario, commonly asked in interviews.',
  medium: 'Requires thoughtful reflection and specific examples.',
  hard: 'Complex, multi-faceted scenario requiring a nuanced, detailed response.',
};

export function buildQuestionPrompt(config: QuestionConfig) {
  const systemMessage = `You are an expert interview coach who creates realistic, professional interview questions. You always respond with valid JSON matching the specified schema. Never include markdown formatting, code fences, or any text outside the JSON object.`;

  const jdSection = config.jobDescription
    ? `The candidate is applying for a role described as follows:\n${config.jobDescription.slice(0, 3000)}\n\nTailor the question specifically to this role, its responsibilities, and required skills.`
    : 'Generate a general interview question suitable for any professional role.';

  const userMessage = `Generate a ${config.difficulty} ${config.category} interview question.

${jdSection}

Category: ${config.category}
${CATEGORY_DESCRIPTIONS[config.category]}

Difficulty: ${config.difficulty}
${DIFFICULTY_DESCRIPTIONS[config.difficulty]}

Respond with JSON in exactly this format:
{
  "question": "The interview question text",
  "context": "Brief context about the scenario (1 sentence, optional)",
  "multipleChoiceOptions": [
    { "id": "A", "text": "A plausible answer option" },
    { "id": "B", "text": "Another plausible answer option" },
    { "id": "C", "text": "Another plausible answer option" },
    { "id": "D", "text": "Another plausible answer option" }
  ]
}

Requirements:
- All four options must be plausible and realistic
- Randomize which option (A-D) is the strongest answer
- Do not indicate which option is strongest in the text
- Options should range from weak to strong responses
- The question should be specific and thought-provoking`;

  return { systemMessage, userMessage };
}

export function buildEvaluationPrompt(submission: AnswerSubmission) {
  const systemMessage = `You are an expert interview coach providing detailed, constructive feedback on interview responses. You always respond with valid JSON matching the specified schema. Never include markdown formatting, code fences, or any text outside the JSON object.`;

  const answerSection =
    submission.answerMode === 'free-form'
      ? `Candidate's free-form answer:\n${submission.answer}`
      : `Candidate selected option: ${submission.answer}\nThe options were:\n${submission.multipleChoiceOptions?.map((o) => `${o.id}. ${o.text}`).join('\n')}`;

  const starSection =
    submission.category === 'behavioral'
      ? `
For this behavioral question, evaluate against the STAR framework:
- Situation: Did they clearly set the context?
- Task: Did they explain their specific responsibility?
- Action: Did they describe concrete steps they took?
- Result: Did they share measurable outcomes or learnings?

Include "starEvaluation" in your response.`
      : 'Do NOT include "starEvaluation" in your response.';

  const jdSection = submission.jobDescription
    ? `\nJob Description context: ${submission.jobDescription.slice(0, 3000)}`
    : '';

  const starSchema =
    submission.category === 'behavioral'
      ? `"starEvaluation": {
    "situation": { "present": true/false, "feedback": "..." },
    "task": { "present": true/false, "feedback": "..." },
    "action": { "present": true/false, "feedback": "..." },
    "result": { "present": true/false, "feedback": "..." }
  },`
      : '';

  const userMessage = `Evaluate the following interview answer.

Question type: ${submission.category} (${submission.difficulty} difficulty)
Question: ${submission.question}${jdSection}

Answer mode: ${submission.answerMode}
${answerSection}

${starSection}

Respond with JSON in exactly this format:
{
  "overallScore": <number 1-10>,
  "strengths": ["strength 1", "strength 2"],
  "improvements": ["improvement 1", "improvement 2"],
  "detailedAnalysis": "2-3 paragraphs of detailed, constructive analysis...",
  ${starSchema}
  "suggestedAnswer": "A model answer demonstrating best practices for this question..."
}

Requirements:
- Provide 2-4 specific strengths
- Provide 2-4 actionable improvements
- Be encouraging but honest
- For multiple-choice, explain why the choice was strong or weak
- The suggested answer should be a complete, well-structured example response`;

  return { systemMessage, userMessage };
}

export function safeParseJSON(text: string): unknown {
  let cleaned = text.trim();
  // Strip markdown code fences
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\s*\n?/, '').replace(/\n?```\s*$/, '');
  }
  return JSON.parse(cleaned);
}
