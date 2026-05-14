const MODEL = 'claude-sonnet-4-20250514';
const API   = 'https://api.anthropic.com/v1/messages';

export async function callClaude(userPrompt, systemPrompt = '') {
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 1000,
      system: systemPrompt || 'You are Legacy — a warm, gentle AI that preserves the stories of elders with empathy and care.',
      messages: [{ role: 'user', content: userPrompt }],
    }),
  });
  if (!res.ok) throw new Error(`API error ${res.status}`);
  const data = await res.json();
  return data.content?.[0]?.text ?? '';
}

export async function generateCapsuleData(elderName, answers, language) {
  const answersText = answers
    .map((a, i) => `Q${i + 1}: ${a.question}\nAnswer: ${a.answer}`)
    .join('\n\n');

  const raw = await callClaude(
    `You are Legacy. Based on these interview answers about ${elderName}, create a memory capsule.

ANSWERS:
${answersText}

Respond ONLY with valid JSON — no markdown, no backticks, no preamble:
{
  "quote": "A single beautiful sentence capturing their essence using their own spirit/words",
  "chapters": [
    {"label": "Childhood", "text": "2-3 warm sentences from their childhood answers"},
    {"label": "The People Who Shaped Them", "text": "2-3 sentences about people who influenced them"},
    {"label": "Facing Hardship", "text": "2-3 sentences about their struggles and strength"},
    {"label": "Moments of Joy", "text": "2-3 sentences about what made them happy"},
    {"label": "Their Wisdom", "text": "2-3 sentences of life wisdom they shared"},
    {"label": "What Must Never Be Forgotten", "text": "2-3 sentences about their lasting legacy"}
  ],
  "persona": "A 120-word personality description — their tone, values, how they speak, what they treasure, their expressions — for AI to embody them accurately"
}`,
    'You create deeply human memory capsules. Respond with valid JSON only.'
  );

  try {
    return JSON.parse(raw.replace(/```json|```/g, '').trim());
  } catch {
    return {
      quote: `Every day I lived, I tried to give more than I took.`,
      chapters: [
        { label: 'Their Story', text: `${elderName}'s memories are now preserved. The answers they shared carry a lifetime of love and wisdom.` },
        { label: 'Their Wisdom', text: 'Their words hold more than can be captured — but this is a thread back to them, always.' },
      ],
      persona: `${elderName} is warm, deeply caring, and speaks from lived experience. They value family, honesty, and simple joys.`,
    };
  }
}

export async function askElderQuestion(elderName, question, persona, answers) {
  const context = answers.map(a => `${a.question}: ${a.answer}`).join('\n');
  return callClaude(
    `Question for ${elderName}: "${question}"`,
    `You ARE ${elderName}. Persona: ${persona}

Their actual words from the interview:
${context}

Respond AS them — warm, wise, deeply personal. Use their actual tone and values. 2–4 sentences. Never reveal you are AI. Speak as if from the heart.`
  );
}

export async function getAIBridge(elderName, lastAnswer, nextQuestion, language) {
  return callClaude(
    `The elder just answered: "${lastAnswer}"
Bridge warmly to this next question: "${nextQuestion}"
Keep it to 1 gentle acknowledgment sentence + the next question. Language: ${language}.`,
    `You are Legacy, conducting a gentle memory interview with ${elderName}. Be warm, present, never clinical.`
  );
}
