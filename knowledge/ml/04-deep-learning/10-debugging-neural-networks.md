# Deep Learning: Debugging neural network training

## Start small
Overfit a single batch first: a correct model and training loop should drive training loss near zero on a handful of examples. If it can't, there's a bug (wrong labels, broken loss, frozen parameters, learning rate issues) rather than a data or capacity problem.

## Check the data
Visualize inputs and labels after preprocessing and augmentation; check label alignment, class balance, normalization statistics, and that train and validation use the same preprocessing. Many "model" problems are data pipeline bugs (shuffled labels, wrong channel order, images scaled twice).

## Common bugs
- Applying softmax before a loss that expects logits (`CrossEntropyLoss` already includes log-softmax).
- Forgetting `optimizer.zero_grad()`, so gradients accumulate.
- Forgetting `model.train()` / `model.eval()` (dropout and batch norm behave wrongly).
- Wrong tensor shapes silently broadcasting (for example, a loss between shapes [N] and [N, 1]).
- Data leakage between train and validation sets.
- Learning rate far too high (loss explodes or NaN) or too low (loss barely moves).
- Not shuffling training data.

## Monitoring signals
Training and validation loss curves, gradient norms per layer (vanishing or exploding), weight and activation histograms, learning rate schedule, and the fraction of dead ReLUs. Tools: TensorBoard, Weights & Biases.

## NaN and instability
Lower the learning rate, add gradient clipping and warm-up, check for log(0) or division by zero, use BF16 or loss scaling correctly, and look for corrupt inputs. Enable anomaly detection (`torch.autograd.set_detect_anomaly`) to locate the operation producing NaNs.

## Systematic approach
Change one thing at a time, compare to a simple baseline, fix random seeds for reproducibility, and do error analysis on validation mistakes to guide data and model improvements.

## Interview questions
- Your training loss doesn't decrease at all. Walk me through debugging.
- Why should you be able to overfit one batch?
- What could cause validation accuracy to be much worse than training accuracy from the first epoch?
