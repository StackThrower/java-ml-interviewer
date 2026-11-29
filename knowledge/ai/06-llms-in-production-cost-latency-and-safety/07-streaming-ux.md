# LLMs in Production: Cost, Latency and Safety — Streaming and user experience

## Streaming
APIs stream tokens via server-sent events. Relay them to clients through your backend (SSE or WebSockets), forwarding chunks as they arrive without buffering. Handle event types: text deltas, tool-use blocks (tool arguments stream as partial JSON), thinking blocks, usage and stop events, and errors mid-stream.

## Backend considerations
Keep connections alive through proxies (disable response buffering in Nginx and similar), set timeouts appropriate for long streams, and cancel the upstream request when the client disconnects to stop paying for unused tokens. Accumulate the full response server-side for logging, moderation and persistence.

## Moderation with streaming
Output checks on the full response conflict with streaming. Options: stream while running fast incremental checks on accumulated text and stop the stream if flagged, buffer a short window, or stream only for low-risk features.

## UX patterns
- Show progress quickly: a placeholder or typing indicator, then streamed text.
- For agents, show steps ("Searching orders…", "Reading 3 documents…") and allow interruption.
- Render markdown incrementally without layout jumps; handle partially streamed code blocks.
- Show sources and citations, and let users give feedback, regenerate, or edit.
- Set expectations: label AI-generated content and indicate uncertainty.
- Make errors recoverable: retry buttons and preserved input.

## Voice
Stream speech recognition, generate short responses, and start text-to-speech on the first complete sentence; support barge-in (user interrupting) by stopping playback and cancelling generation.

## Structured output streaming
Partial JSON parsers let UIs render fields as they arrive; otherwise wait for completion and show a progress state.

## Interview questions
- What happens to cost if a user closes the tab mid-stream, and how do you handle it?
- How do you moderate streamed output?
- What UX patterns make agent latency acceptable?
