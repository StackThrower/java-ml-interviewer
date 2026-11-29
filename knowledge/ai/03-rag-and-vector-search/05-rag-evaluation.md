# RAG and Vector Search: Evaluating RAG systems

## Evaluate the stages separately
- **Retrieval:** did we fetch the passages that contain the answer? Metrics: recall@k (most important; the generator can't use what wasn't retrieved), precision@k, MRR and NDCG.
- **Generation:** given the retrieved context, is the answer correct, complete and grounded?

## Building a test set
Collect real user questions (from logs or support tickets), write or generate reference answers, and label which documents or chunks contain the answer. LLMs can generate synthetic question-answer pairs from documents to bootstrap, but review them and add real queries, which are messier. Include unanswerable questions to test "I don't know" behavior, multi-hop questions, and permission-restricted cases.

## Generation metrics
- **Faithfulness / groundedness:** every claim is supported by the retrieved context (detect hallucinations).
- **Answer relevance:** addresses the question.
- **Correctness:** matches the reference answer (semantically).
- **Context relevance:** how much of the retrieved context was useful.
- **Citation accuracy:** cited sources actually support the claims.
LLM-as-judge with clear rubrics scores these at scale; frameworks such as Ragas, TruLens, DeepEval and observability platforms implement them. Calibrate judges against human labels.

## Diagnosing failures
If the answer chunk wasn't retrieved: fix parsing, chunking, embeddings, hybrid search, query rewriting or filters. If it was retrieved but the answer is wrong: improve the prompt, reduce noise (fewer or reranked chunks), order chunks better, or use a stronger model.

## Online evaluation
Track user feedback, citations clicked, escalation to humans, follow-up rephrasing rates, and "no answer" rates. Re-run offline evaluation on every change to chunking, embeddings, retrieval parameters, prompts or models.

## Interview questions
- What metrics would you track for a RAG chatbot?
- How do you tell whether a bad answer is a retrieval or generation problem?
- How do you build an evaluation set quickly?
