---
description: Krea 2 is Krea's from-scratch image foundation model. The open Krea 2 Raw checkpoint is for fine-tuning; Krea 2 Turbo is an 8-step distilled checkpoint. Architecture, settings, and license notes.
---

# Krea 2 And Krea 2 Turbo <Badge type="info" text="open weights" />

Krea 2 is Krea's first foundation image model trained from scratch. It launched on Krea's hosted platform in May 2026, and two open-weight checkpoints followed on June 22, 2026: **Krea 2 Raw**, a base checkpoint intended for fine-tuning, and **Krea 2 Turbo**, a distilled checkpoint for fast generation.

::: tip Quick Take
Train LoRAs on Raw, generate with Turbo. Both share one architecture, so adapters trained on Raw are meant to be used with Turbo. Krea 2 is not a FLUX.1 derivative, so FLUX.1 LoRAs do not apply.
:::

## At A Glance

| Property | Krea 2 (Raw and Turbo) |
| --- | --- |
| Developer | Krea |
| Architecture | Single-stream diffusion transformer, ~12B parameters |
| Text encoder | Qwen3-VL-4B-Instruct |
| VAE | Qwen-Image VAE (16 latent channels) |
| Weights | [`krea/Krea-2-Raw`](https://huggingface.co/krea/Krea-2-Raw), [`krea/Krea-2-Turbo`](https://huggingface.co/krea/Krea-2-Turbo) |
| Code | [krea-ai/krea-2](https://github.com/krea-ai/krea-2) |

## Raw Versus Turbo

| | Krea 2 Raw | Krea 2 Turbo |
| --- | --- | --- |
| Role | Base checkpoint, before post-training | Post-trained and distilled from Raw |
| Steps | 52 | 8 |
| CFG | 3.5 (full CFG) | Off |
| Typical use | Fine-tuning, LoRA training | Generation |

Settings above are the recommendations in the official repository README. Raw is trained for resolutions up to about 1K and is not recommended for direct inference; Turbo generates from about 1K to 2K. Diffusers support is provided through `Krea2Pipeline`.

Krea's guidance is to **train on Raw and run on Turbo**. Raw has not been distilled, so it is a cleaner target for training, and the shared architecture lets those adapters load on Turbo.

::: info Hosted Krea 2 Versus Open Weights
Krea's hosted platform and some API providers list tiers such as "Krea 2 Large" and "Krea 2 Medium". Krea has not stated that these are identical to the open Raw and Turbo checkpoints, so do not assume hosted results match a local workflow exactly.
:::

::: info Newer Hosted Krea Models
Krea has since launched Krea 3 on its hosted platform. This page covers only the Krea 2 open-weight checkpoints.
:::

## Architecture Notes

- **From scratch.** Krea 2 does not inherit from FLUX.1 or from [FLUX.1 Krea [dev]](./flux-1-krea-dev.md), despite the name.
- **Language-model text encoder.** Prompts are encoded by Qwen3-VL-4B-Instruct, using hidden states from several layers and up to 512 tokens.
- **Shared VAE.** It uses the Qwen-Image VAE, the same latent space as Qwen-Image and [Anima](./anima.md). A shared VAE does not make the diffusion models or their LoRAs interchangeable.

## Recommended Settings

**Krea 2 Turbo**
- 8 steps, CFG disabled (the README uses CFG 0; ComfyUI's template uses CFG 1, which also disables guidance).
- Timestep shift of 1.15, which is ComfyUI's default for this model.
- ComfyUI template: 1024×1024, `euler` sampler, `simple` scheduler.

**Krea 2 Raw**
- 52 steps, CFG 3.5, around 1024×1024.

With CFG disabled, Turbo ignores negative prompts.

## Prompting

From Krea's [prompting guide](https://github.com/krea-ai/krea-2/blob/main/docs/prompting.md):

- Use natural language. Long, detailed prompts give the best results.
- Put text you want rendered in the image inside quotation marks.
- The repository includes a system prompt for expanding short prompts with a language model. ComfyUI's template exposes this as an optional step.

## Tool Support

- **Inference:** ComfyUI (native support with official templates, including a style-reference workflow), Fal, and SGLang.
- **Fine-tuning:** Diffusers, Ostris AI Toolkit, Kohya musubi-tuner, and Fal's trainer, according to the official README.

A 12B-parameter transformer in BF16 is a large download and needs substantial VRAM. FP8 builds, such as ComfyUI's `krea2_turbo_fp8_scaled`, roughly halve the transformer's size. Krea has not published official VRAM requirements; see [Out Of Memory](../troubleshooting/out-of-memory.md) for general strategies.

## License

::: warning Community License With A Revenue Threshold
The weights use the Krea 2 Community License Agreement. Commercial use is permitted only while your organization's total annual revenue, including affiliates, is below US $1,000,000 over the trailing twelve months; above it, an enterprise license is required. Other obligations include content filtering, a notice file when distributing the model, and naming: distributed derivative models must have names that start with "Krea". Read the [license](https://krea.ai/krea-2-licensing) directly before commercial use. The repository's code is separately licensed under Apache 2.0.
:::

## Related Pages

- [Model Families](./model-families.md)
- [FLUX.1 Krea [dev]](./flux-1-krea-dev.md)
- [What Are LoRAs?](../../guides/loras/what-are-loras.md)
- [Licensing And Sources](./licensing-and-sources.md)
