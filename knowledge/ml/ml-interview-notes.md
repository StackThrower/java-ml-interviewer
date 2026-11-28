# Machine Learning Engineer interview notes

## ML Fundamentals

### Bias-variance trade-off
Bias is error from wrong assumptions (underfitting); variance is error from sensitivity to the training sample (overfitting). Expected error = bias² + variance + irreducible noise. More model capacity lowers bias and raises variance. Strong answers use learning curves to tell the two apart: a large train/validation gap means high variance, and both errors high means high bias.

### Regularization
L2 (ridge, weight decay) shrinks weights smoothly; L1 (lasso) drives some weights to exactly zero, so it selects features. Other regularizers are dropout, early stopping, data augmentation, and limits on tree depth or leaf count.

### Data leakage
Leakage is information at training time that won't exist at prediction time: target-derived features, fitting scalers or encoders on the full dataset before splitting, random splits of time series, and duplicate users across splits. Prevent it with pipelines fitted only on training folds, time-based or group-based splits, and checks for suspiciously strong features.

### Validation strategy
Hold-out set, k-fold cross-validation, stratified folds for imbalanced classes, grouped folds when samples are correlated, and walk-forward validation for time series. Keep the test set untouched until the end.

## Model Evaluation Metrics

### Classification metrics
Precision = TP / (TP + FP); recall = TP / (TP + FN); F1 is their harmonic mean. Accuracy is misleading on imbalanced data. ROC-AUC measures ranking quality across thresholds but can look optimistic on heavy imbalance; PR-AUC is more informative when positives are rare. Choose the threshold from business costs, not by default at 0.5.

### Calibration
A calibrated model's predicted probability matches observed frequency. Check it with reliability diagrams and Brier score; fix it with Platt scaling or isotonic regression. This matters when probabilities drive decisions, as in risk scoring.

### Regression metrics
MAE is robust to outliers and in target units. RMSE penalizes large errors more. MAPE breaks near zero. R² is relative to predicting the mean.

### Ranking and recommendation metrics
Precision@k, recall@k, MAP, NDCG (position-discounted gain), and MRR. Offline metrics have to be checked with online A/B tests.

### A/B testing
Define the metric and minimum detectable effect up front, compute sample size, avoid peeking (or use sequential tests), watch guardrail metrics, and beware novelty effects and sample ratio mismatch.

## Classical ML Algorithms

### Linear and logistic regression
Logistic regression models log-odds linearly and is trained by maximizing likelihood (log loss), which is convex. Its coefficients are interpretable when features are scaled, and it is a strong baseline for tabular and text data.

### Decision trees and ensembles
Trees split on impurity (Gini, entropy) or variance reduction and overfit easily. Random forests reduce variance through bagging and feature subsampling. Gradient boosting (XGBoost, LightGBM, CatBoost) fits trees to the gradients of the loss one after another, which reduces bias. Its key hyperparameters are learning rate, number of trees, depth, and subsampling. Boosting is usually state of the art on tabular data.

### Other algorithms
SVMs maximize the margin, and kernels handle non-linear boundaries. k-NN needs feature scaling and suffers from the curse of dimensionality. k-means assumes spherical clusters of similar size; choose k with the elbow method or silhouette score. PCA projects onto directions of maximum variance.

### Imbalanced data
Use class weights, resampling (undersampling, SMOTE) applied only to training data, appropriate metrics (PR-AUC, recall at a fixed precision), and threshold tuning.

## Deep Learning

### Training mechanics
Backpropagation applies the chain rule. Optimizers include SGD with momentum and Adam/AdamW (AdamW decouples weight decay). Learning rate is the most important hyperparameter; warm-up and cosine decay are common. Batch normalization and layer normalization stabilize training. Residual connections ease gradient flow in deep networks.

### Vanishing and exploding gradients
Causes: saturating activations (sigmoid, tanh) and deep chains of multiplications. Fixes: ReLU or GELU, careful initialization (He, Xavier), normalization layers, residual connections, and gradient clipping, which is common for RNNs and transformers.

### Overfitting in neural networks
Dropout, weight decay, data augmentation, early stopping, and more data. With enough data, larger models trained with regularization often generalize better (double descent).

### Architectures
CNNs use local receptive fields and weight sharing, which suits images. RNNs and LSTMs process sequences step by step and struggle with long dependencies. Transformers process sequences in parallel with attention.

## Transformers and LLMs

### Attention
Scaled dot-product attention: softmax(QKᵀ / √d_k) V. Multi-head attention learns different relations in parallel. Self-attention cost is quadratic in sequence length. Positional information comes from sinusoidal, learned, or rotary (RoPE) embeddings.

### Pre-training and fine-tuning
Decoder-only LLMs are pre-trained on next-token prediction, then instruction-tuned (SFT) and aligned with preference methods (RLHF, DPO). Parameter-efficient fine-tuning (LoRA, QLoRA) trains low-rank adapters on top of frozen weights.

### Inference
Tokenization (BPE), the KV cache, sampling (temperature, top-p), quantization (int8, int4), batching and speculative decoding for throughput.

### RAG basics
Retrieval-augmented generation embeds documents, retrieves the most similar chunks for a query, and adds them to the prompt. It reduces hallucination and keeps knowledge up to date without retraining.

## MLOps and Production ML

### Training-serving skew
Training and serving can compute features differently. Prevent this with shared feature code or a feature store, logging served features, and validating input schemas.

### Monitoring
Watch data drift (input distribution changes, measured with PSI or KS tests), concept drift (the relationship between inputs and target changes), prediction distribution, latency, and business KPIs. Labels often arrive late, so proxy metrics matter.

### Deployment patterns
Batch vs online inference, shadow deployments, canary releases, A/B tests, and rollback. Models should be versioned in a registry with lineage: data version, code commit, hyperparameters, and metrics.

### Reproducibility and pipelines
Version data (DVC, lakehouse snapshots), track experiments (MLflow, Weights & Biases), and fix seeds. Orchestrate pipelines with Airflow, Kubeflow, or similar. Retrain on a schedule or when drift triggers it, with automatic evaluation gates before promotion.
