# 🐱 Whiskers — AI Voice Interviewer

A Next.js app that runs a **10-minute voice technical interview** for **Java developers**, **Python developers**, **TypeScript developers**, **ML engineers**, **AI engineers** or **Acumatica developers**.
An animated cat asks questions out loud (its mouth moves in sync with the speech), listens to your spoken answers,
asks **follow-up questions** based on what you said, and at the end shows **scored feedback**.

- **LLM:** Claude Haiku 5.5 (`claude-haiku-5-5`) via the official `@anthropic-ai/sdk`, with structured JSON outputs
- **Topics:** a fixed list of 6 topics per track in `src/lib/topics.ts`. Claude writes the questions itself.
- **RAG:** Markdown notes in `knowledge/<track>/` are chunked, embedded and stored in **Postgres + pgvector**. Each turn retrieves the most relevant notes so questions and grading are grounded (this matters most for niche stacks like Acumatica). A reindex endpoint rebuilds the index.
- **Voice:** browser Web Speech API (speech recognition + speech synthesis), so you don't need another API key for voice
- **Deploy:** `docker compose up` (app + `pgvector/pgvector:pg17`)

## Quick start (Docker)

```bash
cp .env.example .env          # then put your key in ANTHROPIC_API_KEY
docker compose up --build
```

On first start the app waits for Postgres, downloads the local embedding model (~35 MB, cached in the `models` volume) and indexes `knowledge/`. Check progress with `docker compose logs -f app` or `curl localhost:3001/api/health` (`rag.ready: true`).

Open **http://localhost:3001** in **Chrome or Edge** (they support speech recognition), allow the microphone, choose a role and level, and click **Start interview**.

## Local development

```bash
npm install
export ANTHROPIC_API_KEY=sk-ant-...
docker compose up -d db                # optional: Postgres + pgvector on localhost:5433
export DATABASE_URL=postgres://interviewer:interviewer@localhost:5433/interviewer
npm run dev                            # http://localhost:3000
```

Without `DATABASE_URL`, RAG is turned off and the interview works exactly as before.

## How it works

```
Browser                                Next.js API                          Claude Haiku 5.5
───────                                ───────────                          ────────────────
🎙 SpeechRecognition ─ answer ─►  POST /api/interview/turn
                                   ├─ covered topics + suggested next topic
                                   └─ transcript + time ────────── JSON schema ──►  {answer_grade, say, kind, topic}
🔊 speechSynthesis ◄── say ───────┘
🐱 mouth animates on word boundaries

⏱ 10:00 / closing  ───────────►  POST /api/interview/feedback
                                   ├─ scores + recommendation computed from the per-answer grades
                                   └─ graded Q&A pairs ─────────── JSON schema ──►  summary, strengths,
📊 Feedback screen ◄──────────────┘                                                improvements, study plan
```

- **Structured outputs:** every call uses `output_config.format` with a zod schema, so replies are always valid JSON in the right shape.
- **Rules enforced by the schema:** when time is up, `kind` can only be `"closing"`. After 2 follow-ups, the current topic is removed from the allowed topics. `topic` must always be one of the track's topics.
- **Grading during the interview:** each turn first grades the previous answer (`strong` / `good` / `partial` / `weak` / `no_answer`), then responds.
- **Scores computed in code:** topic scores, overall score, recommendation and level come from the grades. Claude writes the narrative (summary, strengths, improvements, study plan), so the feedback can't contradict the evidence.
- **Speed:** interview turns use `effort: "low"` so voice replies come back fast, and feedback uses `effort: "high"`. History is append-only, with prompt caching on.
- **Timing:** the client runs the 10-minute clock. Under 90 s Whiskers asks a final question, and at 0 it closes. If time runs out while you're answering, your answer is sent and Whiskers closes the interview.
- **Answers:** you speak, and the text appears in an editable box (fix transcription errors or type instead). It's sent after a 5-second pause (can be turned off), or when you press **Space** / **Send answer**.

## RAG knowledge base

```
knowledge/<track>/**/*.md   ─ chunk by heading ─►  embed (bge-small, local ONNX)  ─►  rag_chunks (pgvector, HNSW cosine)
                                                                                         │
interview turn: last Q + answer, suggested next topic ─ embed ─► top-k per track ──────────┘──►  <reference_material> in the prompt
feedback: one query per covered topic ─────────────────────────────────────────────────────────►  grounds improvements + study plan
```

- **Add knowledge:** drop `.md` / `.txt` files into `knowledge/java`, `knowledge/python`, `knowledge/typescript`, `knowledge/ml`, `knowledge/ai` or `knowledge/acumatica` (subfolders are fine). Use `##` / `###` headings; each section becomes one or more chunks. The compose file mounts `./knowledge` read-only into the container, so edits on the host are picked up by a reindex. No rebuild is needed.
- **Reindex** (rebuilds the table from the files on disk):

  ```bash
  # everything (drops and recreates the table; required after changing the embedding model)
  curl -X POST localhost:3001/api/rag/reindex -H "Authorization: Bearer $RAG_ADMIN_TOKEN"
  # only some tracks
  curl -X POST "localhost:3001/api/rag/reindex?track=acumatica&track=ai" -H "Authorization: Bearer $RAG_ADMIN_TOKEN"
  # or: -H 'Content-Type: application/json' -d '{"tracks":["java"]}'
  ```

  The response lists the files and chunks per track, the embedding model, and any skipped files. Embeddings are computed before the database transaction, so live interviews keep working during a reindex. A concurrent second reindex gets `409`.
- **Debug retrieval:** `curl "localhost:3001/api/rag/search?track=java&q=volatile%20vs%20synchronized&k=5"`
- **Embeddings:** `EMBEDDING_PROVIDER=local` (default) runs `Xenova/bge-small-en-v1.5` in-process, with no API key. Set `EMBEDDING_PROVIDER=voyage` and `VOYAGE_API_KEY` to use Voyage AI (`voyage-3.5-lite`). If you switch, run a full reindex: until you do, retrieval is turned off because vectors from different models can't be compared.
- **Never blocks the interview:** if Postgres is down, the index is empty, or retrieval takes longer than `RAG_TIMEOUT_MS`, the turn goes ahead without reference material.
- **Security:** set `RAG_ADMIN_TOKEN` for any deployment that isn't on your own machine. Without it, the reindex and search endpoints are open.

## Customising topics

Edit the topic lists in `src/lib/topics.ts`.
To add a new track (e.g. `frontend`), add it to `TRACK_IDS` / `TRACKS` in `src/lib/types.ts`, add its topics to `TOPICS`, a blurb and icon in `src/components/Setup.tsx`, and (optionally) notes in `knowledge/frontend/`.

## Configuration

| Variable | Default | Purpose |
|---|---|---|
| `ANTHROPIC_API_KEY` | (required) | Claude API key |
| `CLAUDE_MODEL` | `claude-haiku-5-5` | Model for turns and feedback |
| `INTERVIEW_DURATION_SEC` | `600` | Interview length |
| `DATABASE_URL` | (unset; set by compose) | Postgres with pgvector. Unset = RAG off |
| `KNOWLEDGE_DIR` | `./knowledge` | Root of the per-track documents |
| `RAG_ADMIN_TOKEN` | (unset) | Bearer token for `/api/rag/*` |
| `RAG_INDEX_ON_START` | `true` | Build the index at startup if it's empty or stale, and index tracks that have no chunks yet |
| `EMBEDDING_PROVIDER` | `local` | `local` (ONNX, in-process) or `voyage` |
| `EMBEDDING_MODEL` | `Xenova/bge-small-en-v1.5` / `voyage-3.5-lite` | Embedding model |
| `VOYAGE_API_KEY` | (unset) | Needed for `EMBEDDING_PROVIDER=voyage` |
| `RAG_TOP_K` / `RAG_MIN_SCORE` | `3` / `0.45` | Chunks per query / minimum cosine similarity |
| `RAG_MAX_CONTEXT_CHARS` | `3500` | Reference text budget per turn |
| `RAG_TIMEOUT_MS` | `2500` | Skip retrieval if slower than this |

Haiku 5.5 doesn't accept `temperature`, and it has no server-side refusal fallback. If Claude declines a turn, the UI shows the error with a **Retry** button.

## Project layout

```
src/app/page.tsx                    setup → interview → feedback flow
src/components/Cat.tsx              animated SVG cat (lip-sync, blinking, eyes follow cursor)
src/components/InterviewRoom.tsx    voice loop, timer, auto-submit
src/components/FeedbackView.tsx     scores, strengths, study plan, transcript
src/hooks/useSpeech.ts              speechSynthesis + SpeechRecognition wrappers
src/app/api/interview/turn          next interviewer turn (Claude)
src/app/api/interview/feedback      final evaluation (grades → scores, Claude narrative)
src/app/api/health                  model / API key / RAG index status
src/app/api/rag/reindex             POST: rebuild the pgvector index from knowledge/
src/app/api/rag/search              GET: debug retrieval
src/lib/rag/                        chunking, embeddings, ingestion, retrieval, startup indexing
src/instrumentation.ts              starts background indexing when the server boots
knowledge/<track>/                  RAG source documents
src/lib/claude.ts                   Claude client (structured outputs)
src/lib/interviewer.ts, prompts.ts  turn + feedback logic
src/lib/topics.ts                   topic lists per track + turn context
```

## Notes

- Speech recognition needs a secure context. `localhost` counts as one, but for access from another machine, put the app behind HTTPS.
- Firefox has no Web Speech recognition, so you type your answers there. The cat still speaks.
- Use headphones so the microphone doesn't pick up the cat's voice.
