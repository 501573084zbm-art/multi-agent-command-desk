# 牛马办公室 · Multi-Agent Command Desk

A real, running multi-agent system built and operated daily — not a demo shell.
One lead agent (Wally) coordinates five subordinate AI agents from different
providers, dispatching tasks, verifying results, and reporting to the human owner.

## Architecture

```
Human owner （老大）
   │  instructions / approval
   ▼
Lead agent Wally (Muse Spark)
   │  dispatch · verify · summarize · archive
   ├── Gemini      (free tier)  — summarization, long context
   ├── Groq        (free tier)  — fast translation, batch short tasks
   ├── Kimi        (¥16 credit) — Chinese writing, code drafts
   ├── OpenRouter  (free models)— model supermarket, fallback
   └── Zhipu GLM   (free tier)  — Chinese, image/video models
```

## How it works

- **Dispatch**: lead splits work, sends each subordinate a goal + input +
  output format + length limit via provider APIs (OpenAI-compatible where possible).
- **Verification**: subordinate output is treated as draft. The lead checks
  facts, numbers and links against firsthand sources before reporting.
  Real example: subordinate research drafts were mostly outdated/fabricated;
  lead verified each item against official pages and kept only 3 of ~30 claims.
- **Cost control**: all subordinates run on free tiers / tiny credit.
  Kimi balance is spent sparingly; OpenRouter/Zhipu restricted to free models.
  No auto top-up anywhere.
- **Safety**: no secrets, keys, wallet data or personal info ever sent to
  subordinates. API keys live in a secure vault, never in frontend code.
- **Memory discipline**: long-term memory changes require backup → diff →
  human confirmation → recovery path.
- **Scheduled operations**: twice-daily firsthand information collection
  (AI tools, free quotas, contests) across domestic + international platforms,
  originals archived, purified report delivered. Hourly self-learning loop
  with firsthand-source verification.
- **3D office UI**: subordinates visualized as employees at desks in a 3D
  office; click a desk to dispatch, switch models per agent, group-chat
  multiple agents with one message, task records with real replies backfilled.

## Free AI API integration

Each provider is wrapped by a small helper (`ask` / `models`) reading its key
from a secure vault surrogate — keys never appear in code, logs or prompts.
See `docs/free-api-setup.md` for how to obtain each free tier.

## Demo

See `docs/demo-plan.md`. Public demo runs with simulated replies or the
visitor's own free key; the private production instance and keys are never exposed.

## License

MIT (entry code). Third-party model outputs subject to provider terms.
