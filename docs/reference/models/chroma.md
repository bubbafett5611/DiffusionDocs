---
description: Chroma is an Apache 2.0, 8.9B-parameter community model derived from FLUX.1 [schnell], trained as a neutral base for fine-tuning. Variants, settings, and compatibility notes.
---

# Chroma <Badge type="info" text="FLUX.1-derived" />

Chroma is an open-weight text-to-image model by Lodestone Rock, published under the Hugging Face organization `lodestones`. It starts from FLUX.1 [schnell], removes about 3 billion parameters, and was retrained on a broad dataset to serve as a neutral, Apache 2.0 base for fine-tuning.

::: tip Quick Take
Chroma looks like FLUX.1 on disk (same VAE, T5-XXL encoder, similar block layout) but runs differently: it uses true CFG with negative prompts, has no CLIP encoder, and needs Chroma-specific loaders. Use LoRAs trained on Chroma rather than assuming FLUX.1 LoRAs transfer.
:::

## At A Glance

| Property | Chroma1-HD / Chroma1-Base |
| --- | --- |
| Developer | Lodestone Rock (`lodestones`) |
| Base | FLUX.1 [schnell] |
| Size | 8.9B parameters |
| Text encoder | T5-XXL only (no CLIP) |
| VAE | FLUX.1 VAE (16 latent channels) |
| License | Apache 2.0 |

## Variants

- **Chroma1-HD**: the recommended general-purpose checkpoint. Retrained from the v48 training checkpoint.
- **Chroma1-Base**: the v48 checkpoint, intended as a fine-tuning starting point.
- **Chroma1-Flash**: described by the developer as a fast version with CFG "baked" in. The model card does not publish settings.
- **Chroma1-Radiance**: an experimental *pixel-space* variant that generates without a VAE. The developer marks it as a work in progress.

The original `lodestones/Chroma` repository holds earlier training checkpoints (v11 to v50) and is deprecated.

## What Changed From FLUX.1 [schnell]

According to the model cards:

- **Smaller model.** A 3.3B-parameter timestep-modulation layer was replaced with a ~250M-parameter network, reducing the model from about 12B to 8.9B parameters.
- **No CLIP.** That modulation layer also carried pooled CLIP features; the developer found they contributed little, so Chroma uses only T5-XXL.
- **Padding masking.** T5 padding tokens are masked during attention.
- **New training data.** A 5-million-image set curated from a larger pool, covering photographic, artistic, anime, and niche styles.

Because guidance was not distilled, Chroma uses real classifier-free guidance rather than FLUX.1 [dev]'s distilled guidance value.

## Recommended Settings

| Source | Steps | CFG | Scheduler |
| --- | --- | --- | --- |
| Model card (Diffusers) | 40 | 3.0 | Default |
| Official ComfyUI template | 26 | 3.5 | beta |

- The ComfyUI template uses the `euler` sampler at 1024×1024 with a shift of 1.0, which the template notes describe as the creator's intended setting.
- Negative prompts work because Chroma uses true CFG. Both official examples use descriptive natural-language negative prompts rather than tag lists.

## Prompting

The official examples use long natural-language descriptions for both the positive and negative prompt. Because Chroma uses only T5-XXL, CLIP-specific tricks such as clip skip or CLIP token weighting do not apply.

## Compatibility

- **Tools:** ComfyUI supports Chroma natively (use the `chroma` text-encoder type). Diffusers provides `ChromaPipeline`, `ChromaImg2ImgPipeline`, and `ChromaInpaintPipeline`. Early checkpoints needed a custom node that is now deprecated.
- **FLUX.1 LoRAs:** not confirmed by the developer. Chroma keeps FLUX.1's block layout but removes and replaces layers some LoRAs target, so results are unpredictable. The community trains LoRAs on Chroma itself.
- **Quantized files:** Comfy-Org publishes FP8 and BF16 repacks; community FP8 and GGUF builds also exist.

::: warning No Built-In Safety Alignment
The developer states that Chroma "has not been aligned with a specific safety filter" and can produce explicit or offensive content. Plan your own filtering if you deploy it to other people.
:::

## Later Lodestone Projects

The same developer has started newer, separate models on other bases, such as Chroma2-Kaleidoscope on [FLUX.2 [klein] Base 4B](./flux-2.md). These are not part of the Chroma1 line, use different architectures, and were marked work-in-progress at the time of writing.

## Related Pages

- [Model Families: FLUX.1](./model-families.md#flux-1)
- [FLUX.2](./flux-2.md)
- [Classifier-Free Guidance](../theory/classifier-free-guidance.md)
- [Model Compatibility](./compatibility.md)
