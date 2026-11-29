# Deep Learning: Transfer learning and fine-tuning

## Why it works
Models pretrained on large datasets (ImageNet, web text, image-text pairs) learn general features: edges and textures in vision, syntax and semantics in language. Reusing them gives strong results with far less labeled data and compute than training from scratch.

## Strategies
- **Feature extraction:** freeze the pretrained backbone and train only a new head. Fast and robust with very little data.
- **Full fine-tuning:** train all layers with a small learning rate. Best accuracy when you have enough data, but costly for large models and prone to catastrophic forgetting.
- **Gradual unfreezing and discriminative learning rates:** unfreeze top layers first and use smaller rates for lower layers, which change less.
- **Parameter-efficient fine-tuning (PEFT):** train small added modules while freezing the base: LoRA (low-rank weight updates), QLoRA (LoRA on a 4-bit quantized base model, enabling large-model fine-tuning on one GPU), adapters, and prefix or prompt tuning. Many task adapters can share one base model.

## Domain gap
The further the target domain is from pretraining (medical scans, satellite images, legal text), the more layers need adapting. Continued pretraining on unlabeled in-domain data before fine-tuning often helps.

## Practical tips
Use the preprocessing and normalization the model was pretrained with, start with a low learning rate and warm-up, use early stopping on validation, and check whether the pretrained model's license allows your use. For LLMs, try prompting and retrieval first; fine-tune for consistent format, style, domain behavior, or to distill a large model's behavior into a smaller, cheaper one.

## Knowledge distillation
Train a smaller student model to match a larger teacher's soft predictions (logits at a temperature), transferring knowledge to a cheaper model for deployment.

## Interview questions
- When would you freeze the backbone instead of fine-tuning everything?
- How does LoRA reduce the cost of fine-tuning?
- Fine-tuning vs RAG for adding company knowledge to an LLM?
