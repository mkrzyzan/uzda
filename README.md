# Uzda

*Uzda* means *bridle* in Polish.

Lightweight AI harness for vibe coders who want a terminal-native loop: type, send, get model output, repeat. 🐎⚡

## Why Uzda

- fast, minimal OpenTUI chat harness
- works great with local LLMs (Ollama-style OpenAI API) or hosted OpenAI-compatible endpoints
- built for quick prompt iteration while coding

## Quickstart

```bash
bun install
bun run src/main.ts
```

Optional CLI footer height:

```bash
bun run src/main.ts --height 8
```

## Configure `.env`

Create a `.env` file in the project root:

```env
# OpenAI-compatible endpoint
OPENAI_API_BASE_URL=http://localhost:11434/v1

# API key used by the OpenAI SDK
OPENAI_API_KEY=ollama

# Model name sent in chat.completions
OPENAI_MODEL=hf.co/gaianet/Bielik-1.5B-v3.0-Instruct-GGUF:Q4_K_M
```

Notes:

- all values are optional (Uzda has defaults)
- defaults are tuned for a local Ollama-compatible setup
- change `OPENAI_MODEL` to any model available on your endpoint

## Stack

- Bun
- TypeScript
- `@opentui/core`
- `openai` SDK

Hack fast. Keep flow. Ship weird ideas. 🎛️
