---
description: MOSS-Image is an Apache 2.0, 5B single-stream image model from OpenMOSS with strong text rendering, long prompts, and JSON layouts. Base vs SFT, settings, fine-tuning, and the Kromoss community fine-tune.
---

# MOSS-Image <Badge type="info" text="Apache 2.0" />

MOSS-Image is an open-weight text-to-image model from the OpenMOSS team, announced on October 16, 2026. It is a 5-billion-parameter single-stream diffusion transformer trained from scratch, released under Apache 2.0, and designed to be easy to fine-tune. It quickly attracted community fine-tunes and LoRAs.

::: tip Quick Take
Use **MOSS-Image-SFT** for generation and **MOSS-Image-Base** for training. Settings are 50 steps at CFG 3 with a "skip layer" guidance trick. It is text-to-image only; editing and control come from community LoRAs.
:::

## At A Glance

| Property | MOSS-Image |
| --- | --- |
| Developer | OpenMOSS |
| Backbone | Single-stream DiT, ~5B parameters |
| Text encoder | Qwen3.5-9B |
| VAE | FLUX.2 VAE (small decoder) |
| License | Apache 2.0 |
| Weights | [`MOSS-Image-SFT`](https://huggingface.co/OpenMOSS-Team/MOSS-Image-SFT), [`MOSS-Image-Base`](https://huggingface.co/OpenMOSS-Team/MOSS-Image-Base) |

**Base vs SFT.** Base has no post-training or guidance distillation, which the developers say makes it easier to train LoRAs on. SFT is fine-tuned from Base on curated data and is the one to use for generation. There is no official few-step version yet; the developers say distillation is in progress, and community LoRAs fill the gap (see [Kromoss](#kromoss)).

## Capabilities

According to the developers:

- **Text rendering** in English and Chinese.
- **Long prompts**, up to about 4,000 tokens.
- **Flexible prompt formats:** natural language, tag sequences, or experimental JSON layouts with bounding boxes.
- **Resolution:** 1, 1.5, or 2 megapixels recommended, at any aspect ratio, with dimensions in multiples of 16. It can extrapolate from about 0.25 MP to 4 MP.

MOSS-Image does not support image editing or reference images on its own. ComfyUI's editing and control templates rely on community LoRAs.

The developers report leading results on text-rendering and layout benchmarks that they created; treat those as developer claims.

## Recommended Settings

From the official user guide:

- **Steps:** 50 or more.
- **CFG:** 3.0 (range 3.0–6.0). Short prompts may need a higher value.
- **Shift:** 5.0.
- **Skip-layer guidance (SLG):** skip layer 22 in the negative branch. Turning SLG off can look more realistic but may collapse some details.
- **Negative prompt:** `nsfw, worst quality, bad anatomy, watermark, jpeg artifact`

ComfyUI's official template is faster: 25 steps, CFG 2.5, the `er_sde` sampler with `simple` scheduler, and skip-layer guidance on layer 22 for the first half of sampling.

## Prompting

- English is recommended; Chinese and other languages also work.
- For tag-style prompts, the developers suggest this order: quality, score, meta, year, character, series, artist, then general tags.
- Insert `\n` where you want line breaks in rendered text, because automatic line breaks may not match expectations.
- The developers publish a prompt-enhancer "skill" for AI agents; ComfyUI's templates use a Qwen3.5-9B model as an optional prompt expander. Turning the expander on rewrites any JSON layout you provide.

## Hardware

MOSS-Image is relatively light. The official pipeline has a `minimal` memory profile that peaks under 4 GiB of GPU memory at 1024×1024 (with about 14 GiB of system RAM), and switches to it automatically on GPUs under 12 GiB. Comfy-Org's INT8 diffusion model is about 5.4 GB; the Qwen3.5-9B text encoder is the larger download.

Some users have reported vertical color banding with the SFT model; community "DeBand" LoRAs address it.

## Fine-Tuning

The developers recommend keeping the text encoder frozen and recaptioning training data with a capable vision-language model. Supported trainers include KohakuMossTrainer (full fine-tunes and LyCORIS), DiffSynth-Studio, and SimpleTuner. A large set of community LoRAs already exists, including few-step distillation, pose, depth, and line-art control.

## Kromoss

**Kromoss**, by Lodestone Rock (the developer of [Chroma](./chroma.md)), is an Apache 2.0 full fine-tune of MOSS-Image-Base at 1024 px. It is a drop-in replacement for MOSS-Image-SFT in the official ComfyUI workflows.

- **Full model:** 50 steps, CFG 3, shift 5, skip layer 22.
- **Turbo LoRAs:** DMD-distilled LoRAs (the DMD2 version is recommended) for 8 steps at CFG 1. Do not merge them into BF16 weights, according to the developer.
- **Weights:** [`lodestones/Kromoss`](https://huggingface.co/lodestones/Kromoss)

## Tool Support

- **ComfyUI:** native support with text-to-image, bounding-box layout, base-model, editing (LoRA), and color/depth control (LoRA) templates. Use the `moss_image` text-encoder type. Older model-card text describing a plugin is out of date.
- **Diffusers:** a custom pipeline loaded with `trust_remote_code`.
- **Other runtimes:** SGLang and vLLM-Omni, plus community projects.

## Related Pages

- [Model Families](./model-families.md)
- [Chroma](./chroma.md)
- [Prompt Structure](../../guides/prompting/prompt-structure.md)
- [What Are LoRAs?](../../guides/loras/what-are-loras.md)
