# Transformers and LLMs: Decoding and sampling strategies

## Greedy and beam search
Greedy decoding picks the most likely token each step: fast and deterministic but prone to repetitive, bland text. Beam search keeps the k best partial sequences, which suits tasks with one right answer (translation, ASR) but produces generic, repetitive output in open-ended generation.

## Sampling controls
- **Temperature:** divides logits before softmax. Below 1 sharpens the distribution (more deterministic); above 1 flattens it (more diverse, more errors). Temperature 0 approximates greedy.
- **Top-k:** sample only from the k most likely tokens.
- **Top-p (nucleus):** sample from the smallest set of tokens whose cumulative probability reaches p, adapting the candidate set to the model's confidence.
- **Min-p:** keep tokens with probability at least a fraction of the top token's.
- **Repetition and frequency penalties** discourage loops.
Low temperature suits extraction, classification and code; higher suits brainstorming and creative writing. Some newer models restrict which sampling parameters can be changed.

## Constrained decoding
Grammar- or schema-constrained decoding masks invalid tokens at each step so output always matches a JSON schema, regex or grammar. Provider "structured outputs" features use this to guarantee valid JSON.

## Stopping
Generation ends at an end-of-sequence token, a stop sequence, or a max-token limit. Truncation at max tokens can leave incomplete output; check the stop reason.

## Speed techniques
Speculative decoding drafts several tokens with a small model (or extra heads) and verifies them in one pass of the large model, producing identical output distribution faster. KV caching avoids recomputing attention for previous tokens.

## Determinism
Even at temperature 0, outputs can vary slightly because of batching and floating-point non-determinism on GPUs, so don't build systems that rely on bit-exact repeatability.

## Interview questions
- Temperature vs top-p: what does each do?
- Why is beam search bad for chatbots?
- How does speculative decoding speed up generation without changing quality?
