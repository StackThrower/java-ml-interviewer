# Transformers and LLMs: Tokenization

## Why subword tokens
Word-level vocabularies can't handle rare words, typos or new terms; character-level sequences are too long. Subword tokenization balances both: frequent words become single tokens and rare words split into pieces.

## Algorithms
- **Byte-Pair Encoding (BPE):** start from characters (or bytes) and repeatedly merge the most frequent adjacent pair. Byte-level BPE (GPT-2 onward) guarantees any input can be encoded with no unknown tokens.
- **WordPiece (BERT):** merges chosen by likelihood gain; uses `##` continuation markers.
- **Unigram language model (SentencePiece):** starts with a large vocabulary and prunes tokens that least reduce likelihood; SentencePiece treats text as raw characters including spaces, which suits languages without whitespace.

## Practical consequences
- Cost and context limits are measured in tokens. English averages roughly 0.75 words per token, but many other languages, code and numbers use more tokens per word, making them costlier.
- Tokenization causes quirks: difficulty counting letters in words, inconsistent splitting of numbers (which affects arithmetic), sensitivity to leading spaces and capitalization, and odd behavior for rare strings ("glitch tokens").
- Vocabulary size (32k–200k+) trades off sequence length against embedding matrix size.
- Special tokens mark roles and boundaries in chat templates (system, user, assistant, end of turn). Using the wrong chat template degrades a model's output.

## Counting tokens
Use the model provider's tokenizer or token-counting API to estimate cost and fit inputs into the context window; never assume a fixed characters-per-token ratio for billing-critical calculations.

## Interview questions
- Why do LLMs struggle to count the letters in a word?
- How does BPE work?
- Why can the same text cost more tokens in some languages?
