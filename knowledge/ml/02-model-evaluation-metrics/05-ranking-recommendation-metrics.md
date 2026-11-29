# Model Evaluation Metrics: Ranking, retrieval and recommendation metrics

## Set-based metrics at k
- **Precision@k:** fraction of the top k results that are relevant.
- **Recall@k:** fraction of all relevant items that appear in the top k; key for retrieval stages in search and RAG.
- **Hit rate@k:** whether at least one relevant item appears in the top k.

## Order-aware metrics
- **MRR (mean reciprocal rank):** the average of 1/rank of the first relevant result; good when one correct answer matters (question answering, navigational search).
- **MAP (mean average precision):** averages precision at each relevant item's position, rewarding systems that rank all relevant items high.
- **NDCG@k:** supports graded relevance (0–3). DCG sums relevance discounted by log2(rank + 1); dividing by the ideal DCG normalizes to [0, 1]. It's the standard metric for search ranking.

## Recommendation-specific concerns
Accuracy alone produces popular, repetitive recommendations. Also measure coverage (share of the catalog recommended), diversity, novelty, serendipity, and fairness across item providers. Offline metrics computed on logged data are biased by what the previous system showed (exposure bias); counterfactual evaluation (inverse propensity scoring) and interleaving experiments help.

## Offline vs online
Offline metrics guide iteration, but the final judge is online: A/B tests on click-through rate, conversion, dwell time, retention or revenue, with guardrail metrics (latency, complaints). Offline improvements often don't translate fully online.

## Building relevance labels
Human judgments (expensive, precise), implicit feedback (clicks, purchases, with position bias; correct with click models), or LLM-as-judge relevance labels calibrated against a human-labeled sample.

## Interview questions
- MRR vs NDCG: when would you use each?
- How would you evaluate the retrieval stage of a RAG system?
- Why might a better offline NDCG not improve online engagement?
