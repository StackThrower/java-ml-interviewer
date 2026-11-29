# Knowledge base

Reference material the interviewer retrieves (RAG) to ask accurate questions, grade answers and build the study plan.

```
knowledge/
  java/        → "java" track
  python/      → "python" track
  typescript/  → "typescript" track
  ml/          → "ml" track
  ai/          → "ai" track
  acumatica/   → "acumatica" track
```

Each track has one overview file (`<track>-interview-notes.md`) plus one folder per topic from `src/lib/topics.ts`, with 10 focused documents each:

```
knowledge/java/
  java-interview-notes.md
  01-core-java-and-oop/01-equals-and-hashcode.md ... 10-solid-and-design-patterns.md
  02-java-collections/...
  ...
  06-spring-and-spring-boot/...
```

Every document starts with `# <Topic>: <Subject>` and uses short `##` sections (under the 1200-character chunk size), so each chunk is retrieved with a heading path such as "Java Concurrency: Virtual threads › Pitfalls".

- Any `.md`, `.markdown`, `.mdx` or `.txt` file inside a track folder (subfolders too) is indexed. Files over 2 MB are skipped.
- Documents are split by heading, so use clear `##` / `###` headings, ideally named after the track's topics in `src/lib/topics.ts`.
- This README is not indexed (only track folders are).

On server start the app compares a fingerprint of each track's files with the one stored at the last indexing and re-indexes any track whose documents were added, edited or deleted, so a restart (`docker compose restart app`) is enough. To rebuild without restarting:

```bash
curl -X POST http://localhost:3001/api/rag/reindex -H "Authorization: Bearer $RAG_ADMIN_TOKEN"
# just one track:
curl -X POST "http://localhost:3001/api/rag/reindex?track=acumatica" -H "Authorization: Bearer $RAG_ADMIN_TOKEN"
```
