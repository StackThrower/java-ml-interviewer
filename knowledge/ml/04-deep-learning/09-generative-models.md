# Deep Learning: Generative models (autoencoders, VAEs, GANs, diffusion)

## Autoencoders
An encoder compresses input into a low-dimensional latent code, and a decoder reconstructs it. Trained on reconstruction loss, they're used for dimensionality reduction, denoising (denoising autoencoders), and anomaly detection (high reconstruction error flags unusual inputs).

## Variational autoencoders
VAEs make the latent space probabilistic: the encoder outputs a mean and variance, a sample is drawn with the reparameterization trick (z = μ + σ·ε) so gradients flow, and the loss combines reconstruction with a KL divergence pulling the latent distribution toward a standard normal. This gives a smooth latent space you can sample from. Outputs tend to be blurrier than other methods. VAEs are also used as the latent compressor in latent diffusion models.

## GANs
A generator creates samples from noise and a discriminator tries to tell real from fake; they're trained adversarially in a minimax game. GANs produce sharp images (StyleGAN) and are fast at inference, but training is unstable: mode collapse (low diversity), non-convergence, and sensitivity to hyperparameters. Techniques such as Wasserstein loss, spectral normalization and progressive growing help.

## Diffusion models
A forward process gradually adds Gaussian noise to data; a network (U-Net or transformer, as in DiT) learns to reverse it by predicting the noise at each step. Generation starts from pure noise and denoises iteratively. They train stably, cover the data distribution well (high diversity), and support conditioning on text through cross-attention with classifier-free guidance (trading diversity for prompt adherence). Latent diffusion (Stable Diffusion) runs the process in a compressed VAE latent space for efficiency. Sampling is slower than GANs, mitigated by better samplers (DDIM), distillation and consistency models. Flow matching is a closely related, increasingly common training formulation.

## Autoregressive models
Generate one token at a time conditioned on previous tokens (GPT-style LLMs, and image or audio tokens).

## Interview questions
- Why do VAEs need the reparameterization trick?
- What is mode collapse in GANs?
- How does classifier-free guidance work?
- Why did diffusion models overtake GANs for image generation?
