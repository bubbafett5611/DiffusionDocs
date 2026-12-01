# Glossary

Concise definitions of common diffusion terms.

::: info How To Use This Glossary
Use this page for quick lookups, then follow links to deeper pages when a term affects workflow decisions or troubleshooting.
:::

## Terms

### Adapter

A small add-on that modifies or steers a model without replacing the whole checkpoint. LoRAs are a common adapter type.

### Attention

A mechanism that lets parts of the model relate different pieces of information, such as image features and text-conditioning features. Attention behavior is one reason prompts can affect both global composition and local details.

### CFG

Classifier-free guidance. A setting that controls how strongly some workflows follow prompt conditioning. See [Classifier-Free Guidance](../theory/classifier-free-guidance.md).

### Checkpoint

A saved set of model weights, often used to refer to the main model file in image generation tools. See [Checkpoints, VAEs, And Adapters](../concepts/checkpoints-vaes-adapters.md).

### Clip Skip

A setting that uses an earlier CLIP text-encoder layer instead of the last one. Mainly relevant to some SD 1.5 checkpoints. See [Text Encoders](../theory/text-encoders.md).

### Conditioning

Information used to steer generation, such as text, images, masks, pose maps, or embeddings. LoRAs are not conditioning; they modify model weights. See [Conditioning](../concepts/conditioning.md).

### ControlNet

An add-on network that conditions generation on a structural input such as a pose skeleton, depth map, or edge map. ControlNets are trained for a specific model family.

### Denoising

The repeated process of moving from noise toward a cleaner sample. See [Denoising](../concepts/denoising.md).

### Denoising Strength

In image-to-image and inpainting, how much of the input is replaced. Low values stay close to the input; high values allow larger changes. See [Image-To-Image](../../guides/workflows/image-to-image.md).

### Distillation

Training a model to reproduce another model's behavior more cheaply, for example in fewer steps or without classic CFG. Turbo and few-step models are usually distilled. See [Model Families](../models/model-families.md).

### Embedding

A learned token or set of tokens used through text conditioning, also called a textual inversion. Embeddings are tied to a specific text encoder, so they only work with the model family they were trained for. See [Common Terms](../../guides/getting-started/common-terms.md#embedding).

### Fine-Tune

A model created by continuing training from a base model to shift its style, subject knowledge, or prompt conventions. See [Model Families](../models/model-families.md#base-models-fine-tunes-and-derivatives).

### Flow Matching

A training formulation, closely related to diffusion, in which the model learns a velocity that moves samples from noise toward data along a path. Rectified flow is one variant. SD 3.5, FLUX.1, and many newer models use it.

### Guidance

The process of pushing denoising toward conditioning. Classifier-free guidance is one common form. See [Classifier-Free Guidance](../theory/classifier-free-guidance.md).

### Hires Fix

A common name, from AUTOMATIC1111-style UIs, for a two-pass workflow: generate at the model's native size, upscale, then refine with a second partial denoise. See [Upscaling And Refinement](../../guides/workflows/upscaling-refinement.md).

### Image-To-Image

A workflow that starts from an existing image instead of pure noise. See [Image-To-Image](../../guides/workflows/image-to-image.md).

### Inpainting

A workflow that edits a masked region of an image. See [Inpainting](../../guides/workflows/inpainting.md).

### IP-Adapter

A specific adapter type that conditions generation on a reference image, such as a style or face reference. Not to be confused with the general term adapter.

### Latent Space

A compressed representation used by many diffusion workflows. See [Latent Space](../concepts/latent-space.md).

### LoRA

Low-rank adaptation. A small adapter that modifies a base model's behavior. See [What Are LoRAs?](../../guides/loras/what-are-loras.md).

### Model Family

A group of models that share architecture, text encoders, and latent space, and therefore share compatible adapters. See [Model Families](../models/model-families.md).

### Negative Prompt

Conditioning that tells some workflows what to avoid. See [Negative Prompts](../../guides/prompting/negative-prompts.md).

### Quantization

Storing model weights at lower precision, such as FP8 or 4-bit formats, to reduce memory use. It can slightly change output and requires tool support. See [Checkpoint Formats](../models/checkpoint-formats.md).

### Safetensors

A file format for model weights that stores tensors without executable code, unlike pickle-based `.ckpt` files. See [Checkpoint Formats](../models/checkpoint-formats.md).

### Sampler

The algorithm that decides how to move through denoising steps. See [Samplers And Schedulers](../concepts/samplers-and-schedulers.md).

### Scheduler

The noise schedule used across denoising steps. See [Samplers And Schedulers](../concepts/samplers-and-schedulers.md).

### Seed

A number used to initialize random noise for generation. See [Seeds And Reproducibility](../concepts/seeds-and-reproducibility.md).

### Steps

The number of denoising iterations the sampler runs. See [Denoising](../concepts/denoising.md).

### Text Encoder

A model component that converts prompt text into conditioning representations. See [Text Encoders](../theory/text-encoders.md).

### Token

A piece of text, often a word fragment, produced by a tokenizer before text encoding. See [Text Encoders](../theory/text-encoders.md#tokenization).

### Trigger Word

A prompt term a LoRA was trained to associate with its concept. See [Trigger Words And Weights](../../guides/loras/trigger-words-and-weights.md).

### UNet And DiT

Two backbone designs for the denoising network. SD 1.5 and SDXL use a convolutional UNet; SD 3.5, FLUX.1, and most newer models use a diffusion transformer (DiT). See [Model Families](../models/model-families.md).

### VAE

Variational autoencoder. In latent diffusion, it converts between pixels and latents. See [Checkpoints, VAEs, And Adapters](../concepts/checkpoints-vaes-adapters.md).
