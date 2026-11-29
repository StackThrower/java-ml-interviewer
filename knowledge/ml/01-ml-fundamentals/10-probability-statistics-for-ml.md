# ML Fundamentals: Probability and statistics essentials

## Maximum likelihood and MAP
Maximum likelihood estimation picks parameters that make the observed data most probable. Minimizing MSE equals MLE under Gaussian noise; minimizing cross-entropy equals MLE for Bernoulli or categorical outputs. MAP estimation adds a prior, which is equivalent to regularization (Gaussian prior → L2, Laplace prior → L1).

## Bayes' theorem
P(A|B) = P(B|A)·P(A) / P(B). The classic base-rate example: a 99%-accurate test for a disease with 1% prevalence gives a positive predictive value of only about 50%. Naive Bayes classifiers apply the theorem with a conditional independence assumption.

## Distributions to know
Bernoulli and binomial (binary outcomes), Poisson (counts per interval), Gaussian (sums of many effects via the central limit theorem), exponential (waiting times), uniform, categorical and multinomial, beta (probabilities; conjugate prior for Bernoulli), and heavy-tailed distributions (power laws in user behavior).

## Descriptive statistics
Mean vs median (robust to outliers), variance and standard deviation, percentiles (p95 latency), correlation (Pearson for linear, Spearman for monotonic relations). Correlation isn't causation; confounders can create spurious relationships.

## Hypothesis testing and A/B tests
A p-value is the probability of data at least as extreme as observed if the null hypothesis is true, not the probability that the null is true. Choose sample size up front with a power analysis (minimum detectable effect, α, power). Pitfalls: peeking and stopping early, multiple comparisons (use corrections like Bonferroni or Benjamini-Hochberg), novelty effects, sample ratio mismatch, and network effects between users. Confidence intervals communicate effect size and uncertainty better than a bare p-value.

## Information theory
Entropy measures uncertainty; cross-entropy measures the cost of coding true labels with predicted probabilities; KL divergence measures how one distribution differs from another (used in VAEs, distillation, and RLHF penalties). Information gain drives decision tree splits.

## Interview questions
- What does a p-value of 0.03 mean?
- Why is minimizing cross-entropy equivalent to maximizing likelihood?
- Explain the base-rate fallacy with an example.
