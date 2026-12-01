---
description: Ideogram 4 is Ideogram's first open-weight image model, a 9.3B single-stream DiT known for text rendering, with JSON prompts, bounding-box layout, and color palettes. Settings, prompting, and its non-commercial license.
---

# Ideogram 4 <Badge type="info" text="typography" />

Ideogram 4 is the first open-weight text-to-image model from Ideogram, a company known for hosted models with strong text rendering. Released on June 3, 2026, it is a 9.3-billion-parameter model trained from scratch. It is designed around **structured JSON prompts** with explicit layout and color controls.

::: tip Quick Take
Ideogram 4 is aimed at typography, signage, logos, and layout-heavy designs. Write prompts as JSON, or let a language model convert plain text to JSON for you; plain prompts give weaker results and can trigger the safety filter. The open weights are non-commercial.
:::

## At A Glance

| Property | Ideogram 4 |
| --- | --- |
| Developer | Ideogram |
| Backbone | Single-stream DiT, 9.3B parameters |
| Text encoder | Qwen3-VL-8B-Instruct |
| VAE | FLUX.2 VAE (32 latent channels) |
| Resolution | 256–2048 per side, up to 6:1 aspect ratio |
| Weights | Quantized only: [`ideogram-4-fp8`](https://huggingface.co/ideogram-ai/ideogram-4-fp8), [`ideogram-4-nf4`](https://huggingface.co/ideogram-ai/ideogram-4-nf4) (gated) |

The open release is quantized (FP8 and NF4); no full-precision weights are published on Hugging Face. Reference code is on [GitHub](https://github.com/ideogram-oss/ideogram4) under Apache 2.0, separately from the model license.

## Architecture Notes

- **Single-stream transformer.** Text and image tokens are processed as one sequence through 34 transformer blocks.
- **Rich text conditioning.** Hidden states from 13 layers of the Qwen3-VL-8B encoder are combined, and prompts can be up to 2048 text tokens long.
- **Two-model guidance.** Ideogram ships a separate unconditional transformer alongside the main one. Classifier-free guidance compares the two, so there is no conventional negative prompt string. Both files must be loaded, which roughly doubles the diffusion-model download.
- **Shared VAE.** It uses the FLUX.2 VAE. As with other models that share a VAE, adapters are still not interchangeable.

## Capabilities

According to Ideogram:

- multilingual text rendering, including signage, logos, captions, and multi-line text
- explicit **bounding-box layout** for objects and text
- **color palettes**: up to 16 hex colors per image and 5 per element

Ideogram also publishes benchmark rankings for the model; treat those as developer claims.

## Prompting

Ideogram 4 expects a structured JSON caption. The main fields are:

- `high_level_description`: one-paragraph summary of the image.
- `style_description`: aesthetics, lighting, photography, medium, and color palette.
- `compositional_deconstruction`: background plus a list of `elements`, each an object or a text block with its own description, bounding box, and optional colors.

Bounding boxes use normalized 0–1000 coordinates, ordered `[y_min, x_min, y_max, x_max]`.

**Plain text.** Ideogram's documentation is inconsistent here: the model card says plain prompts work but JSON is better, while its prompting guide says plain prompts "will not work" and are likely to trigger the safety warning. The practical answer is to use **magic prompt**: a language model that expands plain text into JSON. Ideogram's reference code calls a hosted magic-prompt API by default and also publishes the system prompt so you can use another LLM. ComfyUI's official template includes the system prompt.

## Recommended Settings

The reference sampler is Euler flow matching with a schedule that uses high CFG for most steps and a lower CFG for the last few:

| Preset | Steps | CFG |
| --- | --- | --- |
| Quality (default) | 48 | 7, then 3 for the last 3 steps |
| Default | 20 | 7, then 3 for the last 2 steps |
| Turbo | 12 | 7, then 3 for the last step |

- Ideogram's highest-quality setting is 2048×2048 with the Quality preset.
- Suggested sizes include 1024×1024, 1536×1024, 1920×1088, and 2048×768. Dimensions must be multiples of 16.
- ComfyUI's official template exposes the same three presets through an `Ideogram4Scheduler` node and a dual-model guider.

## Safety Filtering

Training data was filtered for explicit content, and Ideogram's reference code adds prompt and output moderation. Blocked generations return a gray "Image blocked by safety filter" image. Ideogram expects anyone serving or redistributing the model to keep these filters, and the license forbids circumventing them. False positives are more common with non-JSON prompts.

## Hardware And Tools

- **ComfyUI:** native support (from day 0), with FP8, INT8, and NVFP4 repacks from Comfy-Org. Each repack needs both the conditional and unconditional diffusion files (about 8.6 GB each in FP8) plus the ~10 GB text encoder.
- **Diffusers:** `Ideogram4Pipeline` is available on recent Diffusers builds; Ideogram's own table lists Diffusers support for the NF4 build.
- **VRAM:** Ideogram publishes no official figure. Community reports vary widely with quantization and offloading.
- **LoRAs:** community adapters and fine-tunes exist on Hugging Face. Under the license, they count as derivatives and are also non-commercial.

## Relation To Hosted Ideogram

Ideogram's hosted service has moved on to newer versions (4.5 and 4.6 at the time of writing), which add editing and higher resolutions. Those versions have no open weights. Ideogram has not stated that the open Ideogram 4 matches the hosted 4.0 model exactly.

## License

::: warning Non-Commercial Weights And Outputs
The weights use the **Ideogram Non-Commercial Model Agreement**. It permits use, modification, and derivatives for non-commercial purposes only, and its definition excludes generating output for revenue-generating products or their promotion. Hosting the model as an API counts as distribution. Ideogram claims no rights in outputs, but outputs may not be used to train competing models. Ideogram offers separate commercial licensing; check [Ideogram's licensing page](https://ideogram.ai/licensing/) and the [license text](https://github.com/ideogram-oss/ideogram4/blob/main/model_licenses/LICENSE-IDEOGRAM-4-NON-COMMERCIAL) before any commercial use.
:::

## Related Pages

- [Model Families](./model-families.md)
- [Qwen-Image](./qwen-image.md)
- [Bad Anatomy Or Text](../troubleshooting/bad-anatomy-or-text.md)
- [Licensing And Sources](./licensing-and-sources.md)
