# Model Evaluation Metrics: Fairness and responsible evaluation

## Why it matters
Models trained on historical data can reproduce or amplify biases (lending, hiring, healthcare, policing), creating legal risk (anti-discrimination laws, the EU AI Act for high-risk systems) and harm.

## Group fairness definitions
- **Demographic parity:** equal positive prediction rates across groups.
- **Equal opportunity:** equal true positive rates across groups.
- **Equalized odds:** equal TPR and FPR across groups.
- **Predictive parity:** equal precision across groups.
- **Calibration within groups:** a score of 0.7 means 70% positive in every group.
When base rates differ between groups, these criteria generally can't all hold at once (impossibility results), so choosing one is a value judgment tied to the application's harms.

## Measuring
Compute metrics by group (and intersections of groups), with confidence intervals since some groups are small. Tools: Fairlearn, AIF360, and slice-based evaluation dashboards. Removing the sensitive attribute doesn't remove bias, because proxies (ZIP code, name, school) carry the same information; you often need the attribute to measure fairness at all.

## Mitigation
- Pre-processing: rebalancing or reweighting data, better data collection for underrepresented groups.
- In-processing: fairness constraints or adversarial debiasing during training.
- Post-processing: group-specific thresholds (legally sensitive in some domains).
- Process: human review for high-stakes decisions, appeal mechanisms, documentation (model cards, datasheets), and monitoring fairness metrics in production.

## Other responsible-AI checks
Robustness to perturbations and adversarial inputs, privacy (membership inference, PII leakage), explainability (SHAP, counterfactual explanations) for affected users and regulators, and safety evaluations for generative models.

## Interview questions
- Your loan model has equal accuracy across groups but different false negative rates. Is it fair?
- Why doesn't dropping the gender column make a model fair?
- Equal opportunity vs demographic parity?
