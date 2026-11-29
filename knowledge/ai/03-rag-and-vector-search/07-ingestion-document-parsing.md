# RAG and Vector Search: Ingestion and document parsing

## Garbage in, garbage out
Retrieval quality is capped by text extraction quality. Broken PDFs, lost tables, merged columns and repeated headers poison chunks and embeddings.

## Parsing by format
- **HTML:** strip navigation, footers, ads and scripts; keep headings, lists and tables; convert to Markdown.
- **PDF:** text-based PDFs need layout-aware extraction (reading order, columns, tables); scanned PDFs need OCR. Layout models and tools (Unstructured, Docling, cloud document AI services) detect titles, tables and figures. Multimodal LLMs can parse difficult pages into Markdown directly, at higher cost.
- **Office documents:** extract with structure preserved (headings in Word, sheets and ranges in Excel, slides with speaker notes).
- **Code:** chunk by function or class with file paths and signatures as metadata.
- **Tickets and chats:** group threads, keep timestamps and resolution status, strip signatures and quoted replies.

## Tables and images
Keep tables intact, convert them to Markdown or row-wise text ("Plan: Pro, Price: $20, Seats: 5"), and add captions. Describe charts and diagrams with a vision model if their content matters.

## Metadata
Capture source URL, title, section path, author, created and updated dates, version, language, product, and access control lists. Metadata enables filters (latest version only, user's region), citations and freshness ranking.

## Incremental updates and deletions
Track document hashes or modified times to re-embed only changed documents, handle deletions (remove orphaned chunks), and keep the index consistent with permission changes. Record which embedding model and chunking configuration built each chunk; changing either requires re-indexing.

## Deduplication
Remove exact and near-duplicate documents (old versions, copies) so they don't crowd out diverse results.

## Interview questions
- How would you ingest 10,000 scanned PDFs with tables?
- What metadata would you store with each chunk and why?
- How do you keep the index in sync with a changing wiki?
