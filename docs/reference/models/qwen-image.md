---
description: Qwen-Image is Alibaba Qwen's open image family, known for text rendering in English and Chinese. Covers Qwen-Image, 2512, the Edit models, Layered, and the newer Qwen-Image-2.1 with its different license.
---

# Qwen-Image <Badge type="info" text="text rendering + editing" />

Qwen-Image is a family of image generation and editing models from Alibaba's Qwen team. The original model, released on August 4, 2025, is a 20-billion-parameter MMDiT that is especially strong at rendering text in images, including Chinese. The family has since grown to include editing models, an image-layering model, and a newer, smaller Qwen-Image-2.1 generation with a different architecture and license.

::: tip Quick Take
Two generations share the name. The **20B Qwen-Image line** (Qwen-Image, 2512, the Edit models) is Apache 2.0. **Qwen-Image-2.1** (September 2026) is a separate 7B architecture under a non-commercial research license. Adapters and settings do not transfer between the two.
:::

## Model Overview

| Model | Released | Purpose | License |
| --- | --- | --- | --- |
| Qwen-Image | Aug 2025 | Text-to-image | Apache 2.0 |
| Qwen-Image-Edit | Aug 2025 | Single-image editing | Apache 2.0 |
| Qwen-Image-Edit-2509 | Sep 2025 | Multi-image editing | Apache 2.0 |
| Qwen-Image-Layered | Dec 2025 | Split an image into RGBA layers | Apache 2.0 |
| Qwen-Image-Edit-2511 | Dec 2025 | Editing, improved consistency | Apache 2.0 |
| Qwen-Image-2512 | Dec 2025 | Text-to-image update | Apache 2.0 |
| Qwen-Image-2.0 | Feb 2026 | Hosted only | Service terms |
| Qwen-Image-2.1 / 2.1-Turbo | Sep–Oct 2026 | Generation and editing | Qwen Research License |

All open models are on Hugging Face under the [`Qwen`](https://huggingface.co/Qwen) organization. Release dates follow the official [Qwen-Image repository](https://github.com/QwenLM/Qwen-Image).

## The 20B Qwen-Image Line

### Architecture

| Property | Qwen-Image, 2512, Edit models |
| --- | --- |
| Backbone | 20B MMDiT |
| Text encoder | Qwen2.5-VL-7B |
| VAE | Qwen-Image VAE (16 latent channels) |
| Guidance | True CFG (negative prompt supported) |

The Qwen-Image VAE is also used by [Anima](./anima.md) and [Krea 2](./krea-2.md). Sharing a VAE does not make those models' LoRAs interchangeable.

### Text-To-Image Settings

From the official model cards (Diffusers examples):

- **Steps:** 50.
- **CFG:** 4.0 (`true_cfg_scale`). Use a negative prompt, or a single space if you have nothing to exclude.
- **Resolution:** around 1.6 megapixels. Official sizes include 1328×1328 (1:1), 1664×928 (16:9), and 1472×1104 (4:3).

Qwen-Image-2512 improves realism, natural detail, and text rendering over the original, and its card provides an official Chinese-language negative prompt aimed at waxy skin, oversaturation, and the "AI look".

ComfyUI's official templates use the `euler` sampler, `simple` scheduler, and a shift of about 3.1. Several templates load a speed LoRA by default (see [Lightning LoRAs](#lightning-loras)); without it, use the 50-step, CFG 4 settings above.

### Editing Models

The Edit models feed the input image to both the Qwen2.5-VL encoder (for meaning) and the VAE (for appearance), so they can make both precise and semantic edits:

- **Qwen-Image-Edit:** one input image. Add, remove, or change elements; restyle; rotate objects; and edit text in English or Chinese while keeping the original font and style.
- **Qwen-Image-Edit-2509:** multiple input images, such as person + product or person + scene. The model card says it works best with 1 to 3 inputs. Also accepts depth, edge, and keypoint maps directly.
- **Qwen-Image-Edit-2511:** reduces drift between edits, improves character consistency and group photos, and builds in some effects that previously needed popular community LoRAs.

The 2509 and 2511 model cards use 40 steps and CFG 4.0. In ComfyUI, use the `TextEncodeQwenImageEdit` or `TextEncodeQwenImageEditPlus` nodes, and downscale very large inputs, which the official template notes can degrade results.

### Qwen-Image-Layered

Qwen-Image-Layered decomposes an existing image into separate RGBA layers that can be edited independently. Its model card recommends 640-pixel resolution and four layers as a starting point.

### Lightning LoRAs

Speed LoRAs such as **Qwen-Image-Lightning** reduce generation to 4 or 8 steps at CFG 1. They are made by the LightX2V team, a third party credited in Qwen's README, not by the Qwen team. Versions exist for Qwen-Image, 2512, and several Edit releases; use the one that matches your model. At CFG 1, negative prompts have no effect.

## Qwen-Image-2.0 And 2.1

**Qwen-Image-2.0** (February 2026) unified generation and editing with native 2K output. It is available through Qwen's hosted services; no open weights were found.

**Qwen-Image-2.1** (September 2026) and **Qwen-Image-2.1-Turbo** (October 2026) are open-weight but architecturally different from the 20B line:

| Property | Qwen-Image-2.1 |
| --- | --- |
| Backbone | 7B single-stream DiT |
| Text encoder | Qwen3-VL-8B |
| VAE | 64-channel RGBA VAE, 16× spatial compression |
| Native size | 2048×2048 (2K) |

Notable capabilities, per the official README:

- generation and editing in one model
- transparent (RGBA) image generation and layer editing
- up to 10 reference images, with local edits marked by circles, painted annotations, or masks

**Settings.** The base model defaults to 40 steps; the official examples run without classic CFG. Turbo uses 8 steps at CFG 1 with a schedule stored in the checkpoint. Qwen recommends its own prompt-rewriting models (`Qwen-Image-2.1-PE-T2I` and `-PE-I2I`) for best results. ComfyUI supports 2.1 natively, with official templates.

::: warning Qwen-Image-2.1 Is Not Apache 2.0
Qwen-Image-2.1, 2.1-Turbo, and the prompt-rewriting models use the **Qwen Research License**, which limits use to research and evaluation unless you obtain a commercial license from Qwen. The license does not explicitly address generated outputs, so do not assume commercial use of images is allowed. Read the [license](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE) before use.
:::

## Prompting

- Use natural language. Both English and Chinese are supported, and text rendering works in both.
- Put the exact text you want rendered in quotation marks and describe where it should appear.
- Qwen provides official prompt-enhancement tools that rewrite short prompts into detailed ones. For the 20B line these call Qwen's hosted API; for 2.1 they are downloadable models.

## Hardware

Qwen does not publish minimum VRAM figures. The 20B models are large: the FP8 weights alone are about 19 GB, and the Qwen2.5-VL-7B encoder adds more. ComfyUI notes that its FP8 template ran on a 24 GB GPU. Community tools offer heavier offloading for smaller GPUs. Qwen-Image-2.1's 7B transformer is considerably smaller, and Comfy-Org publishes int8 versions.

## Tool Support

- **ComfyUI:** native support for every open model listed above, with official templates.
- **Diffusers:** `QwenImagePipeline`, `QwenImageEditPipeline`, `QwenImageEditPlusPipeline` (2509 and 2511), `QwenImageLayeredPipeline`, and `QwenImage21Pipeline`.

## Related Pages

- [Model Families](./model-families.md)
- [Z-Image](./z-image.md)
- [Bad Anatomy Or Text](../troubleshooting/bad-anatomy-or-text.md)
- [Licensing And Sources](./licensing-and-sources.md)
