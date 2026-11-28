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

- Any `.md`, `.markdown`, `.mdx` or `.txt` file inside a track folder (subfolders too) is indexed. Files over 2 MB are skipped.
- Documents are split by heading, so use clear `##` / `###` headings, ideally named after the track's topics in `src/lib/topics.ts`.
- This README is not indexed (only track folders are).

After you add or change files, rebuild the index:

```bash
curl -X POST http://localhost:3001/api/rag/reindex -H "Authorization: Bearer $RAG_ADMIN_TOKEN"
# just one track:
curl -X POST "http://localhost:3001/api/rag/reindex?track=acumatica" -H "Authorization: Bearer $RAG_ADMIN_TOKEN"
```
