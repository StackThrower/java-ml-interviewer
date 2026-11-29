# Deep Learning: Convolutional neural networks

## Convolutions
A convolutional layer slides small learnable filters (kernels, such as 3×3) across the input, computing dot products to produce feature maps. Two inductive biases make CNNs efficient for images: local connectivity (features depend on nearby pixels) and weight sharing (the same filter is applied everywhere, giving translation equivariance). This uses far fewer parameters than fully connected layers.

## Key hyperparameters
Kernel size, number of filters (output channels), stride (step size, which downsamples), padding ("same" keeps spatial size), and dilation (larger receptive field without more parameters). Output size = (W − K + 2P) / S + 1.

## Pooling and receptive field
Max or average pooling downsamples feature maps and adds some translation invariance. Stacking layers grows the receptive field: early layers detect edges and textures, deeper layers detect parts and objects. Global average pooling replaces large fully connected heads.

## Landmark architectures
LeNet, AlexNet (ReLU, GPUs, dropout), VGG (deep stacks of 3×3 convolutions), Inception (multi-branch), ResNet (residual connections), MobileNet and EfficientNet (depthwise separable convolutions and compound scaling for efficiency), and ConvNeXt (modernized CNNs competitive with vision transformers). Vision Transformers (ViT) split images into patches and apply self-attention; they need more data or pretraining but scale very well.

## Common tasks
Classification, object detection (YOLO, Faster R-CNN, DETR), semantic and instance segmentation (U-Net, Mask R-CNN, SAM), and image embeddings for retrieval (CLIP).

## Practical training
Use pretrained backbones (transfer learning), data augmentation (flips, crops, color jitter, MixUp, CutMix), normalization matching the pretrained model, and mixed precision training.

## Interview questions
- Why are CNNs better than fully connected networks for images?
- What determines a convolution's output size?
- What is a receptive field?
- CNN vs Vision Transformer: trade-offs?
