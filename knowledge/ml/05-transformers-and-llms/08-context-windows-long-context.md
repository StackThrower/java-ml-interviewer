# Transformers and LLMs: Context windows and long-context behavior

## What the context window is
The maximum number of tokens (input plus output) a model can attend to in one request. Modern models range from tens of thousands to a million or more tokens. Everything the model "knows" about the current task beyond its weights must fit in this window.

## Costs of long context
Attention compute grows quadratically with length, and the KV cache grows linearly, so long prompts raise latency and cost. Prompt caching (reusing processed prefixes across requests) reduces both for repeated content such as system prompts, documents and conversation history.

## Quality issues
Models don't use all positions equally: "lost in the middle" studies showed information buried in the middle of long contexts is used less reliably than information at the start or end, although newer models are much better. Needle-in-a-haystack tests check simple retrieval; multi-hop reasoning across long contexts remains harder. Irrelevant context can distract models and lower accuracy.

## Long context vs retrieval
Long context is simpler (no retrieval pipeline) and helps when the whole document matters (contract review, codebase questions). RAG is cheaper per query, scales to corpora far larger than any window, and makes sources explicit. Many systems combine them: retrieve generously, then let a long-context model read the results.

## Managing context in applications
Put stable instructions first and dynamic content later (cache-friendly), use clear delimiters (XML tags) for documents, put questions after long documents, summarize or truncate old conversation turns, remove stale tool outputs in agents, and keep track of token budgets.

## Extending context
Techniques include RoPE scaling (position interpolation, YaRN), training on long sequences in a later phase, sliding-window or hybrid attention, and efficient kernels.

## Interview questions
- When would you choose long context over RAG?
- What is the "lost in the middle" problem?
- How does prompt caching reduce cost?
