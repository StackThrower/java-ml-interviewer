# Deep Learning: Regularization and generalization in deep networks

## Dropout
During training, each unit is zeroed with probability p (commonly 0.1–0.5) and the remaining activations are scaled by 1/(1 − p) (inverted dropout), so no rescaling is needed at inference. It prevents co-adaptation of features and acts like an ensemble of subnetworks. Disable it in evaluation with `model.eval()`.

## Weight decay
L2-style shrinkage of weights. With Adam, use AdamW so decay isn't distorted by adaptive learning rates. Biases and normalization parameters are usually excluded from decay.

## Data augmentation
The most effective regularizer for perception tasks: random crops, flips, rotations, color jitter, RandAugment, MixUp and CutMix for images; SpecAugment for audio; back-translation, synonym replacement and noise for text. Augmentations must preserve the label.

## Early stopping
Monitor validation loss or the target metric and keep the best checkpoint; stop after a patience window without improvement.

## Label smoothing
Replace one-hot targets with (1 − ε) for the true class and ε/(K − 1) for others, reducing overconfidence and often improving calibration and generalization.

## Other techniques
Stochastic depth (randomly dropping residual blocks), smaller models or pruning, ensembling and checkpoint averaging (EMA of weights), and transfer learning from pretrained models, which is the biggest practical win when labeled data is limited.

## Diagnosing generalization
Plot training and validation curves. A widening gap means overfitting: add data, augmentation or regularization. Both curves high means underfitting: increase capacity, train longer, or lower regularization. Validation loss rising while accuracy still improves can mean the model is becoming overconfident.

## Interview questions
- How does dropout behave differently at training and inference time?
- Why use AdamW instead of Adam with L2?
- What would you do if your CNN overfits a dataset of 5,000 images?
