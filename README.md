# Legacy by Anima 🕯️

> AI that interviews your elders and preserves them forever.

## What it does

1. **Setup** — Enter your elder's name, language (English/Tamil/Hindi/Telugu/Malayalam/Kannada), optionally upload their voice in any format
2. **Interview** — AI gently asks 8 beautiful questions. You type or speak your answers. AI bridges warmly between questions
3. **Memory Capsule** — A beautiful visual story is generated: childhood, struggles, joy, wisdom, legacy
4. **Talk to them** — Ask what they would say. AI responds using only their words and persona

## Deploy to Vercel (5 minutes)

```bash
# 1. Install dependencies
npm install

# 2. Test locally
npm run dev

# 3. Push to GitHub
git init
git add .
git commit -m "Legacy by Anima"
git remote add origin https://github.com/YOUR_USERNAME/legacy-anima.git
git push -u origin main

# 4. Go to vercel.com → New Project → Import your repo → Deploy
```

## Tech stack

- React 18 + Vite
- Anthropic Claude API (claude-sonnet-4-20250514)
- Vanilla CSS (no UI library)
- Browser MediaRecorder API for voice
- Accepts any audio/video format for upload

## ML Concepts used

- **RAG (Retrieval Augmented Generation)** — "Talk to them" uses only the elder's actual interview answers as context, not general knowledge
- **Persona modeling** — Claude is shaped to embody the elder's tone, values, and expressions
- **Structured memory extraction** — Freeform conversation → organized life chapters
- **Multilingual NLP** — 6 Indian languages supported natively

## What I'd build next

- Voice cloning via ElevenLabs to hear their actual voice respond
- Photo upload to show their face in the capsule
- Shareable public memory pages (permanent URLs)
- Family tree integration — multiple elders, one family archive
- Scheduled reminders: "It's been 6 months. Your elder has a birthday coming."

## What I deliberately cut

- User accounts (complexity, not needed for core)
- Voice synthesis (requires paid API + significant build time)
- Video avatar (HeyGen/D-ID API — future version)
- Database (localStorage is enough for demo)
