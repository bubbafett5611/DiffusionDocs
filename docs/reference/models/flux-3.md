---
description: FLUX 3 is Black Forest Labs' multimodal model family. FLUX 3 Image Klein is its 5.6B open-weight image model with editing, up to 10 references, and bounding-box layout. Settings, prompting, and license.
---

# FLUX 3 <Badge type="info" text="image + editing" />

FLUX 3 is Black Forest Labs' (BFL) third model generation, announced in July 2026 as a multimodal family covering images, video with audio, and robotics. For image generation, the important releases are the hosted **FLUX 3 Image** API (October 1, 2026) and **FLUX 3 Image Klein** (October 15, 2026), a compact open-weight image model.

::: tip Quick Take
FLUX 3 Image Klein is the FLUX 3 model you can run locally: a 5.6B image transformer that generates, edits, and combines up to 10 reference images. Always run its prompt upsampler; the model was trained on upsampled captions. It shares the FLUX.2 VAE, but it is a new architecture, so do not assume FLUX.2 adapters work.
:::

## Variants

| Variant | Access | Purpose |
| --- | --- | --- |
| FLUX 3 Image | Hosted API | Generation and editing |
| FLUX 3 Image Klein | Open weights (gated) | Step-distilled, fast generation |
| FLUX 3 Image Klein Base | Open weights (gated) | Undistilled, for fine-tuning |
| Klein Prompt Upsampler | Open (Apache 2.0) | Rewrites prompts for Klein |

BFL also offers FLUX 3 Video (hosted, video with audio) and has released FLUX 3 Action, an open robotics model. Neither generates still images, so they are outside this page's scope. BFL has not disclosed the hosted FLUX 3 Image model's size or components.

Weights: [`black-forest-labs/flux-3-image-klein`](https://huggingface.co/black-forest-labs/flux-3-image-klein), [`flux-3-image-klein-base`](https://huggingface.co/black-forest-labs/flux-3-image-klein-base), and a ComfyUI repack at [`flux-3-image-klein-comfy`](https://huggingface.co/black-forest-labs/flux-3-image-klein-comfy). Access is gated behind accepting the license.

## Klein Architecture

| Property | FLUX 3 Image Klein |
| --- | --- |
| Backbone | Flow-matching transformer, 5.6B parameters |
| Text encoder | Qwen3-VL-4B-Instruct |
| VAE | FLUX.2 VAE (32 latent channels) |
| Prompt upsampler | Qwen3.5-9B fine-tune |

The 5.6B figure covers only the image transformer. The text encoder (~4B) and upsampler (~9B) are separate, which matters for memory.

**Distilled vs Base.** The default Klein checkpoint is step-distilled and runs in 4 to 16 steps without CFG. **Klein Base** was trained without step or guidance distillation; it is slower but intended for fine-tuning and LoRA training. According to BFL, LoRAs trained on Base load into the distilled model without conversion.

### Compatibility With FLUX.2

Klein uses the same VAE file as FLUX.2, so latents are compatible at the VAE level. The transformer, however, has a different layout and conditioning width, and the text encoder differs from both FLUX.2 [dev] and FLUX.2 [klein]. BFL has not published a compatibility statement; based on the architecture, expect FLUX.2 and FLUX.1 LoRAs **not** to work. See [FLUX.2](./flux-2.md).

## Capabilities

- Text-to-image, with output up to 4K according to BFL.
- Instruction-based editing. See [Instruction-Based Editing](../../guides/workflows/instruction-editing.md).
- Up to **10 reference images** for multi-reference generation and editing.
- **Bounding-box layout**: place elements in specific regions, or move and remove them in an edit.

BFL notes that boxes set placement and scale but are not a hard mask: very small boxed elements may not appear, and edits can change content outside the box.

## Recommended Settings

| Model | Steps | CFG |
| --- | --- | --- |
| Klein (distilled) | 16 (range 4–16) | None (1) |
| Klein Base | 50 | 3.5–4 |

- BFL's documentation and model cards give 3.5 for Base; its GitHub README and shipped ComfyUI workflows use 4.
- ComfyUI's official templates use the `euler` sampler, `simple` scheduler, and 1024×1024.
- For a LoRA on the distilled model, BFL suggests a LoRA strength around 0.75 (0.5–1.0).
- With several references, many pipelines fit each reference under about 1 megapixel.

## Prompting

Klein and the hosted API behave differently, so follow the right guide.

**Klein (open weights)**

- **Always use the prompt upsampler.** BFL states that the model was trained on captions written by the upsampler, and prompts sent as typed give noticeably weaker, more generic results. The upsampler is on by default in BFL's CLI, Diffusers, and the official ComfyUI workflows.
- The upsampler writes English output.
- For style, describe attributes (palette, stroke, texture) rather than naming a specific artwork.

**Hosted FLUX 3 Image API**

- Short prompts are fine; the service expands them automatically and returns the expanded prompt.
- There is no negative prompt, seed, or guidance field. Describe what you want positively ("an empty promenade" rather than "no crowds").

**Both**

- Order prompts roughly as medium, subject, setting, light, then framing. Skip quality tags like "masterpiece".
- For text, quote the exact words and say where they go and how they look. Proofread quoted strings; BFL notes rendered text can still be inaccurate.
- Hex colors work when tied to one named object, for example "the mug in #e01075".
- Bounding boxes are passed as a small element table appended to the prompt, with coordinates on a 0–1000 scale. Check the tool's documentation, because coordinate order and format differ between the API and some local interfaces.

## Hardware

According to BFL's README, peak memory for the reference code at 1024×1024 is about 31 GB in BF16 and 25–26 GB in FP8 or NVFP4, before the upsampler, which adds about 28 GB more. Lower-memory paths exist:

- **ComfyUI INT8 files.** BFL says these run on 8 GB GPUs such as the RTX 3070, and on GPUs without FP8 support. The official templates use INT8 transformer, text encoder, and quantized upsampler files, and suggest BF16 if you have more than 24 GB of VRAM.
- **FP8** needs an NVIDIA Ada, Hopper, or Blackwell GPU; **NVFP4** needs Blackwell.

Speed figures published by BFL and NVIDIA are developer measurements on specific hardware. See [Out Of Memory](../troubleshooting/out-of-memory.md) for general strategies.

## Tool Support

- **ComfyUI:** native support, with official templates for text-to-image, editing, and bounding boxes. Use the `flux3` text-encoder type.
- **Diffusers:** supported through modular pipelines (`Flux3ModularPipeline` and `Flux3DistilledModularPipeline`), which may require installing Diffusers from source.
- **Other runtimes** listed by BFL include SGLang, vLLM, and TensorRT-LLM. Ostris AI Toolkit supports LoRA training.

## License

::: warning FLUX Kommunity License
Klein and Klein Base use the **FLUX Kommunity License v1.0**. It allows non-commercial use, and lets "Qualifying Users" (under US $5 million in annual revenue, including affiliates) use outputs commercially and run the model in production to generate those outputs. BFL's model card cautions that this is not blanket permission for commercial fine-tuning or redistribution, and BFL's own pages describe the terms in slightly different ways. Conditions include content filtering and a ban on using the model or its outputs to improve competing models. Read the license on the model page before commercial use. The prompt upsampler and reference code are Apache 2.0.
:::

## Related Pages

- [FLUX.2](./flux-2.md)
- [Model Families](./model-families.md)
- [Instruction-Based Editing](../../guides/workflows/instruction-editing.md)
- [Licensing And Sources](./licensing-and-sources.md)
