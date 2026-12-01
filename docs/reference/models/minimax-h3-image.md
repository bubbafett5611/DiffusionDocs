---
description: MiniMax-H3-Image is a 33B open-weight model for 16-megapixel generation and editing with up to 16 references. Architecture, very large memory needs, settings, and a license that excludes the EU, UK, South Korea, and USA.
---

# MiniMax-H3-Image <Badge type="warning" text="territory-restricted license" />

MiniMax-H3-Image is an open-weight image generation and editing model from MiniMax, released on November 10, 2026. It is a 33.1-billion-parameter transformer distilled to 6 steps, designed to output about **16 megapixels** natively and to edit with up to **16 reference images**. It quickly became one of the most downloaded open image models on Hugging Face.

::: warning Read The License First
The MiniMax-H3-Image license does **not** cover use in the **European Union, United Kingdom, Republic of Korea, or United States**. Use there requires a separate agreement with MiniMax. Elsewhere, commercial use above US $1 million in annual revenue, or offering the model as a hosted service, also needs MiniMax's written authorization. See [License](#license).
:::

## At A Glance

| Property | MiniMax-H3-Image |
| --- | --- |
| Developer | MiniMax |
| Backbone | Dense single-stream transformer, 33.1B parameters |
| Text encoder | MiniMax-H3's Qwen3-VL-32B-based encoder (~67 GB) |
| VAE | Custom VAE, 16× downsampling, 24 latent channels |
| Native output | ~16 MP, from 4096×4096 to 6272×2688 |
| Weights | [`MiniMaxAI/MiniMax-H3-Image`](https://huggingface.co/MiniMaxAI/MiniMax-H3-Image) |

The model is derived from MiniMax's H3 video model with the audio branch removed. Text, reference images, and the target image are packed into one sequence, and reference images are read by both the text encoder and the VAE.

## Capabilities

- Text-to-image and editing in one checkpoint.
- Up to 16 reference images, referred to in the prompt as `<Picture 1>`, `<Picture 2>`, and so on.
- Native output around 16 MP at any common aspect ratio. The model card gives a working range of roughly 4–20 MP; smaller requests in the official API are rendered at a larger size and downscaled.
- English prompts. The model card says the model expects a detailed English description of the whole image.

MiniMax describes it as having "the strongest instruction following among open-source models"; treat that as a developer claim. The model card does not include a limitations section. ComfyUI's documentation notes that chained edits can drift, for example toward blown-out background highlights.

## Recommended Settings

The model is distilled twice: once for steps and once for guidance.

- **Steps:** 6. The official API rejects other values.
- **CFG:** 1 (none). Negative prompts are not supported; describe what you want, including what to avoid, in the positive prompt.
- **Resolution:** about 16 MP, such as 4096×4096, 4736×3552, or 5472×3072.

ComfyUI's official templates use 6 steps, CFG 1, the `euler` sampler, and the `simple` scheduler, with a zeroed negative conditioning.

## Prompting And The Prompt Expander

The model performs best with long, detailed English captions. MiniMax provides a separate prompt-expansion model, **MiniMax-H3-Image-PE** (a fine-tuned 27B language model, FP4), which turns short prompts into detailed captions. ComfyUI's templates use a smaller Qwen3.5-9B model as the expander instead, so it fits beside the diffusion model.

For edits, ComfyUI's guide recommends:

1. name each reference by its `<Picture N>` tag
2. describe the target result and what happens to each subject
3. describe only what changes, and state what must stay the same

## Hardware

This is one of the largest open image models to run locally.

- In BF16 the transformer and text encoder are each about 62–67 GB; according to the Diffusers documentation they do not fit on an 80 GB GPU together, and a 4736×3552 image peaks at about 65 GB with offloading.
- Comfy-Org publishes smaller INT8, W4A8, and NVFP4 files. Its templates use a 21 GB INT8 diffusion model and a ~27 GB INT8 text encoder. Comfy-Org's files are labeled "pruned" and are smaller than the official checkpoint; the published sources do not explain what was pruned.

See [Out Of Memory](../troubleshooting/out-of-memory.md).

## Tool Support

- **ComfyUI:** native support, with text-to-image, editing, and character-swap templates. Use the `minimax` text-encoder type.
- **Diffusers:** Modular Diffusers pipeline (`MiniMaxH3ImageModularPipeline`), installed from source.
- **Other runtimes:** SGLang, vLLM-Omni, LightX2V, and DiffSynth-Studio, according to the model card.
- **LoRAs:** a community ecosystem is forming, including character-swap, outpainting, and few-step distillation LoRAs.

## P-Image-OSS

**P-Image-OSS** by Pruna AI is often mentioned alongside H3-Image, but it is a separate fine-tune of MiniMax's **H3 video model**, not of H3-Image. It uses a different VAE, a smaller Qwen3-VL-4B-based text encoder, 8 steps, and targets 8 MP output with up to 8 input images. It also uses a different license (the MiniMax H3 Community License) with a US $20 million revenue threshold and no hosted-service clause, but the **same territory exclusion**. See [`PrunaAI/P-Image-OSS`](https://huggingface.co/PrunaAI/P-Image-OSS).

## License

The **MiniMax-H3-Image Community License Agreement** ([text](https://huggingface.co/MiniMaxAI/MiniMax-H3-Image/blob/main/LICENSE)) includes:

- **Territory:** licensed worldwide *excluding* the EU, UK, Republic of Korea, and USA.
- **Commercial authorization:** required in advance if your annualized revenue (with affiliates) exceeds US $1 million, or if you provide a hosted service to third parties.
- **Attribution:** commercial products must prominently display "MiniMax-H3-Image".
- **Outputs:** MiniMax claims no rights over outputs, but outputs may not be used to improve other AI models.
- **Other conditions:** downstream users must be bound by the use restrictions, services must maintain safeguards, and AI-generated content shared publicly must be disclosed.

Some third-party summaries have misstated the territory clause. Read the license text itself.

## Related Pages

- [Model Families](./model-families.md)
- [Instruction-Based Editing](../../guides/workflows/instruction-editing.md)
- [Licensing And Sources](./licensing-and-sources.md)
- [Out Of Memory](../troubleshooting/out-of-memory.md)
