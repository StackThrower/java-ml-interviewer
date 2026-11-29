# Deep Learning: Training efficiently on GPUs and at scale

## Mixed precision
Train with 16-bit floats for most operations: FP16 with loss scaling to prevent underflow, or BF16, which has FP32's exponent range and usually needs no scaling (standard on modern accelerators). Tensor cores give large speedups, and memory use roughly halves. FP8 training is used for the largest models on recent hardware.

## Memory budget
GPU memory holds parameters, gradients, optimizer states (Adam keeps two moments per parameter, so roughly 16 bytes per parameter in mixed precision with FP32 master weights) and activations. Reduce it with smaller micro-batches plus gradient accumulation (simulating a large batch), activation checkpointing, 8-bit optimizers, and efficient attention kernels (FlashAttention).

## Parallelism
- **Data parallelism (DDP):** each GPU holds a model copy and processes different data; gradients are averaged with all-reduce.
- **Sharded data parallelism (ZeRO, FSDP):** shard optimizer states, gradients and parameters across GPUs to fit larger models.
- **Tensor parallelism:** split individual layers' matrices across GPUs (needs fast interconnects like NVLink).
- **Pipeline parallelism:** split layers into stages across GPUs, with micro-batches to keep stages busy.
- **Expert parallelism** for mixture-of-experts models.
Large LLM training combines several of these (3D parallelism).

## Input pipeline
GPUs often wait on data. Use multiple data-loader workers, pinned memory, prefetching, efficient formats (WebDataset, Parquet, TFRecord), and preprocessing offline where possible. Profile GPU utilization (`nvidia-smi`, PyTorch profiler) to find bottlenecks.

## Compilation and kernels
`torch.compile` fuses operations and reduces Python overhead; fused optimizers and FlashAttention reduce memory traffic.

## Reliability
Checkpoint regularly (including optimizer and scheduler state and RNG seeds), handle node failures with resumable training, watch loss spikes (lower learning rate, skip bad batches, gradient clipping), and track experiments.

## Interview questions
- How does gradient accumulation work?
- What's the difference between DDP and FSDP?
- Why is BF16 often preferred over FP16?
