# ML Fundamentals: Types of learning and problem framing

## Supervised learning
Learn a mapping from inputs to labeled outputs: classification (discrete labels) and regression (continuous values). Requires labeled data, which is often the most expensive part.

## Unsupervised learning
Find structure without labels: clustering (k-means, DBSCAN, hierarchical, Gaussian mixtures), dimensionality reduction (PCA, UMAP, t-SNE for visualization), density estimation and anomaly detection, and association rules.

## Self-supervised learning
Create labels from the data itself: predict the next token (GPT), masked tokens (BERT), masked image patches, or match augmented views (contrastive learning, CLIP). It powers foundation models that are later fine-tuned or prompted.

## Semi-supervised and weak supervision
Combine a few labels with many unlabeled examples (pseudo-labeling, consistency regularization), or generate noisy labels from heuristics and LLMs, then denoise them. Active learning selects the most informative examples for humans to label.

## Reinforcement learning
An agent learns a policy by acting in an environment and receiving rewards, balancing exploration and exploitation. Used in games, robotics, recommendations and bandits, and RLHF / RL from verifiable rewards for LLMs. Contextual bandits are a practical middle ground for personalization.

## Framing a business problem
1. Define the decision the model supports and how success is measured (business KPI and offline metric).
2. Check whether ML is needed; a rule or heuristic may be enough as a baseline.
3. Define the label precisely and the prediction time (what's known then).
4. Identify data sources, label quality and biases.
5. Choose a simple baseline, then iterate.
6. Plan deployment, monitoring, and feedback loops (models can influence future data).

## Interview questions
- How would you frame "reduce customer churn" as an ML problem?
- When would you not use ML?
- What is self-supervised learning and why is it so important now?
