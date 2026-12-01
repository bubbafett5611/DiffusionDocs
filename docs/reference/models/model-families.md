# Model Families

A model family is a group of related models that share important assumptions, such as architecture, text encoders, training style, or expected workflow behavior.

::: tip Quick Take
Choose models by compatibility and intended use, not only by popularity or example images.
:::

## Why Families Matter

Model family can affect:

- prompt style
- supported image sizes
- LoRA compatibility
- negative prompt behavior
- sampler and scheduler expectations
- tool support

## Common Evaluation Questions

- What architecture or family is this model based on?
- What tool or backend supports it well?
- What resolution range is expected?
- Does it need a specific VAE or text encoder?
- Are LoRAs or embeddings available for it?
- What license or usage terms apply?

## Common Open-Weight Families

The table below is a starting map, not a ranking. It lists widely used open-weight families and the details that most often decide compatibility. Always confirm specifics on the model card for the exact version you download.

| Family | Backbone | Text Encoder(s) | Native Size |
| --- | --- | --- | --- |
| Stable Diffusion 1.5 | UNet | CLIP ViT-L/14 | 512×512 |
| SDXL | UNet | CLIP ViT-L + OpenCLIP ViT-bigG | 1024×1024 |
| Stable Diffusion 3.5 | MMDiT transformer | CLIP-L, CLIP-G, T5-XXL | ~1 megapixel |
| FLUX.1 | Rectified-flow transformer | CLIP-L, T5-XXL | ~1 megapixel |

LoRAs, embeddings, and control models trained for one row generally do not work on another row, even when both load in the same tool.

Primary sources: [SD 1.5](https://huggingface.co/stable-diffusion-v1-5/stable-diffusion-v1-5), [SDXL](https://huggingface.co/stabilityai/stable-diffusion-xl-base-1.0), [SD 3.5 Large](https://huggingface.co/stabilityai/stable-diffusion-3.5-large), [FLUX.1 [dev]](https://huggingface.co/black-forest-labs/FLUX.1-dev), [FLUX.1 [schnell]](https://huggingface.co/black-forest-labs/FLUX.1-schnell).

### Stable Diffusion 1.5

An early, widely fine-tuned latent diffusion model from Stability AI's Stable Diffusion line. It is small enough to run on modest GPUs and still has a large archive of community checkpoints and LoRAs. It was trained around 512×512, so larger images usually need a hires-fix or upscale pass. License: CreativeML Open RAIL-M.

### SDXL

A larger UNet model with two text encoders and a 1024×1024 training target. SDXL has a very large ecosystem of fine-tunes. Several popular anime and illustration checkpoints, such as Pony Diffusion V6 XL, Illustrious-XL, and NoobAI-XL, are SDXL derivatives. They share SDXL's architecture but have shifted prompt conventions (often [booru-style tags](../../booru-tag-browser.md)), so LoRAs may transfer between them only partially. License: CreativeML Open RAIL++-M for the base model; derivatives can add their own terms.

### Stable Diffusion 3.5

A transformer-based family (Multimodal Diffusion Transformer, or MMDiT) with three text encoders, including the T5-XXL language model. It uses a 16-channel latent space, so SD 1.5/SDXL VAEs and LoRAs do not apply. Released under the Stability AI Community License, which has revenue-based conditions for commercial use.

### FLUX.1

A family from Black Forest Labs built on a 12-billion-parameter rectified-flow transformer with CLIP-L and T5-XXL text encoders and a 16-channel VAE. Variants differ in license and intended use:

- **FLUX.1 [schnell]**: few-step distilled variant, Apache 2.0.
- **FLUX.1 [dev]**: guidance-distilled variant under the FLUX.1 [dev] Non-Commercial License.
- **FLUX.1 Kontext [dev]**: image-editing variant guided by a reference image and instruction.
- **FLUX.1 Krea [dev]**: an aesthetics-focused variant developed with Krea. See [FLUX.1 Krea [dev]](./flux-1-krea-dev.md).

Community derivatives exist too, such as [Chroma](./chroma.md). FLUX.1 is a different architecture from its successor, [FLUX.2](./flux-2.md).

Guidance-distilled FLUX.1 models use a separate "distilled guidance" value rather than classic classifier-free guidance, and typically run with CFG at 1, which also means negative prompts have no effect unless a workflow adds true CFG back. See [Classifier-Free Guidance](../theory/classifier-free-guidance.md).

### Newer Open Models

Newer models often pair a diffusion transformer with a language model as the text encoder, and many use a 16-channel latent space. Each has its own adapter ecosystem. Individual model notes:

- [Anima](./anima.md): ~2B anime and illustration model built on Cosmos-Predict2, prompted with tags or natural language.
- [FLUX.1 Krea [dev]](./flux-1-krea-dev.md): FLUX.1 [dev]-compatible model tuned for natural photographic aesthetics.
- [Krea 2 And Krea 2 Turbo](./krea-2.md): Krea's ~12B from-scratch model, with a base checkpoint for training and an 8-step distilled checkpoint for generation.
- [FLUX.2](./flux-2.md): Black Forest Labs' second generation, with built-in multi-reference editing. Includes the 32B [dev] and the small [klein] models.
- [FLUX 3](./flux-3.md): BFL's third generation. FLUX 3 Image Klein is a 5.6B open-weight model with editing, 10 references, and bounding-box layout.
- [Chroma](./chroma.md): Apache 2.0, 8.9B model derived from FLUX.1 [schnell] and retrained as a neutral fine-tuning base.
- [Qwen-Image](./qwen-image.md): Alibaba Qwen's 20B family known for English and Chinese text rendering, plus editing models and the newer Qwen-Image-2.1.
- [MiniMax-H3-Image](./minimax-h3-image.md): 33B model for ~16 MP generation and editing with 16 references. Its license excludes the EU, UK, South Korea, and USA.
- [MOSS-Image](./moss-image.md): Apache 2.0, 5B text-to-image model with strong text rendering and an active fine-tuning community.
- [Ideogram 4](./ideogram-4.md): Ideogram's 9.3B typography-focused model with JSON prompts. Non-commercial.
- [Lumina-Image 2.0 And Neta Lumina](./lumina-image-2.md): compact Apache 2.0 base and its tag-friendly anime fine-tunes.
- [Z-Image](./z-image.md): Alibaba Tongyi-MAI's 6B Apache 2.0 family, including the 8-step Z-Image-Turbo.

### Hosted Models

Many capable image models are hosted-only and have no downloadable weights. See [Hosted Image Models](../tools/hosted-image-models.md).

### Other Notable Open Models

New open-weight models appear constantly. These are additional families with native ComfyUI support that were seeing significant use in late 2026 but do not have dedicated pages yet; check each model card for settings and license details.

| Model | Developer | License | Notes |
| --- | --- | --- | --- |
| [HiDream-I1 / O1](https://huggingface.co/HiDream-ai/HiDream-O1-Image) | HiDream.ai | MIT | O1 is a pixel-space model with no VAE |
| [Fibo 2.0](https://huggingface.co/briaai/Fibo-2.0-dev) | Bria AI | Non-commercial (check card) | ~8B; structured prompts; editing variant |
| [ERNIE-Image](https://huggingface.co/baidu/ERNIE-Image) | Baidu | Apache 2.0 | 8B; 8-step Turbo variant |
| [Ming-Image Design](https://huggingface.co/inclusionAI/Ming-Image-0.2-Design) | inclusionAI | MIT | 6B; UI, infographic, and design images |
| [HunyuanImage 2.1 / 3.0](https://huggingface.co/tencent/HunyuanImage-3.0) | Tencent | Tencent Hunyuan Community | 3.0 is an 80B mixture-of-experts model |

Many of these share components with each other, such as the FLUX.2 VAE or Qwen3-VL text encoders. As with the families above, shared parts do not make LoRAs interchangeable.

## Base Models, Fine-Tunes, And Derivatives

A base model is a broad foundation trained to support many prompts. A fine-tune continues training from a base model to shift behavior toward a domain, style, subject type, or workflow. A derivative may include merges, distillation, quantization, or other transformations.

These distinctions matter because a fine-tune usually inherits many assumptions from its base:

- compatible LoRA family
- expected prompt syntax
- text encoder behavior
- resolution habits
- VAE or latent-space assumptions
- scheduler and guidance ranges

When a model page says "based on SDXL" or "Flux-derived," that is not trivia. It is a compatibility clue.

## Architecture And Training Lineage

Model families can differ in architecture, not only in training data. Some use UNet-style diffusion backbones; others use transformer-based designs or different text encoder stacks. Some are trained for broad text-to-image use, some are optimized for editing, some are distilled for low-step inference, and some are packaged for specific hosted systems.

This is why settings cannot be copied blindly between families. A guidance value, negative prompt style, or sampler that works well for one family may be ineffective or harmful for another.

## How To Evaluate A New Model

Before using a model seriously, test it with a small baseline:

1. Read the model card or repository notes.
2. Confirm the intended base family and license.
3. Use the recommended resolution and sampler defaults first.
4. Generate several simple prompts without LoRAs.
5. Add one adapter or workflow feature at a time.
6. Save metadata for any result you want to reproduce.

::: info Good Examples Are Not Enough
Example images show what is possible. They do not prove that the model works for your prompts, license needs, hardware, or UI. Evaluate the workflow you actually intend to run.
:::

