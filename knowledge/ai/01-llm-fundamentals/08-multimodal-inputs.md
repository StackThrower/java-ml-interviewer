# LLM Fundamentals: Working with images, PDFs and audio

## Vision input
Multimodal LLMs accept images alongside text: screenshots, photos, charts, diagrams, scanned forms. Images are converted to tokens (cost scales with resolution), so resize to what the task needs. Good uses: document understanding and extraction without separate OCR, UI analysis, chart reading, visual QA, and content moderation.

## PDFs and documents
Many APIs accept PDFs directly, processing both extracted text and page images, which helps with tables, layouts and figures. For large document sets, preprocess with parsing tools (layout-aware PDF parsers, OCR for scans) and retrieve relevant pages instead of sending everything.

## Prompting with images
Put images before the related question, reference multiple images explicitly ("Image 1 is the invoice, Image 2 is the purchase order"), ask for structured outputs for extraction, and specify what to do when text is unreadable. Validate extracted numbers, since models can misread small or blurry text.

## Limitations
Precise spatial reasoning, counting many small objects, reading tiny fonts, and exact coordinates can be unreliable. People identification and sensitive inferences may be restricted by policy.

## Audio
Speech-to-text (ASR) converts audio for LLM processing; some models take audio natively or support real-time voice conversation. Text-to-speech turns answers into speech. Voice applications need low latency end to end: streaming ASR, fast models with short responses, and streaming TTS, plus handling of transcription errors and interruptions.

## Image generation
Separate models (diffusion-based or native multimodal generators) create images from text; they have their own safety and licensing considerations.

## Interview questions
- How would you extract line items from scanned invoices with an LLM?
- What affects the cost of image inputs?
- What makes a voice assistant feel responsive?
