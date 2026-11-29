# Model Evaluation Metrics: Regression metrics

## Error metrics
- **MAE:** average absolute error, in the target's units, robust to outliers; corresponds to the median.
- **MSE:** average squared error, penalizing large errors heavily.
- **RMSE:** square root of MSE, back in target units; always ≥ MAE, and a large gap between them indicates some big errors.
- **MAPE:** mean absolute percentage error, intuitive for business but undefined at zero targets, explodes near zero, and penalizes over-forecasts more than under-forecasts. **sMAPE** and **WAPE** (sum of absolute errors / sum of actuals) are more stable alternatives for forecasting.
- **RMSLE:** RMSE on log(1 + y), for targets spanning orders of magnitude where relative errors matter (prices, counts); it penalizes under-prediction more.

## Goodness of fit
**R²** = 1 − SS_res / SS_tot: the share of variance explained relative to predicting the mean. It can be negative on test data when the model is worse than the mean. It isn't comparable across datasets with different variance, and adding features never lowers training R² (adjusted R² penalizes extra features).

## Choosing
Match the metric to the business cost: if a $100 error is just twice as bad as $50, use MAE; if large errors are disproportionately harmful, use RMSE; for demand forecasting across products of different scales, use WAPE or scaled errors (MASE, which compares to a naive seasonal forecast).

## Beyond point errors
Prediction intervals and quantile loss evaluate uncertainty; coverage checks whether 90% intervals contain 90% of outcomes. Residual plots (residuals versus predictions, versus features, and over time) reveal heteroscedasticity, bias and missing non-linearity.

## Baselines
Always compare to simple baselines: the mean or median, last value (naive forecast), or seasonal naive. A model that barely beats them may not be worth deploying.

## Interview questions
- MAE vs RMSE: when do you choose each?
- Why is MAPE problematic?
- Can R² be negative?
