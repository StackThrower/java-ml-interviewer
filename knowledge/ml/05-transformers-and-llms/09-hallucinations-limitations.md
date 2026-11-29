# Transformers and LLMs: Hallucinations and limitations

## What hallucinations are
Fluent but false or unsupported output: invented facts, citations, APIs, or quotes. Causes include training on next-token prediction (which rewards plausible continuations, not truth), gaps or outdated knowledge (a training cutoff), training and evaluation incentives that reward guessing over admitting uncertainty, ambiguous prompts, and pressure to answer when the context lacks the answer.

## Types
Intrinsic (contradicts the provided source) vs extrinsic (adds unsupported claims). Factual errors vs faithfulness errors in summarization and RAG.

## Mitigation
- Ground answers in retrieved sources (RAG) and instruct the model to answer only from them and say "I don't know" otherwise.
- Ask for citations or quotes from the context and verify them programmatically.
- Use tools for things LLMs do poorly: calculators and code execution for math, search for fresh facts, databases for exact records.
- Lower temperature for factual tasks.
- Self-consistency (sample several answers and compare) and verification steps by a second model call.
- Evaluate faithfulness with LLM judges or NLI models, and track hallucination rates over time.
- Design UX that shows sources and uncertainty, with human review for high-stakes outputs.

## Other limitations
Knowledge cutoff, sensitivity to prompt phrasing, weak exact arithmetic and counting (tokenization), inconsistent reasoning on novel problems, sycophancy (agreeing with the user's wrong premise), prompt injection vulnerability, bias from training data, and non-determinism.

## Interview questions
- Why do LLMs hallucinate?
- How would you reduce hallucinations in a customer-support bot?
- How do you measure faithfulness in a RAG system?
