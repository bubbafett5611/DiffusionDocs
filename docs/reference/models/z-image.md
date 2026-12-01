---
description: Z-Image is Alibaba Tongyi-MAI's 6B Apache 2.0 image family. Z-Image-Turbo generates in 8 steps on 16 GB GPUs; Z-Image base supports full CFG and fine-tuning. Settings and compatibility.
---

# Z-Image <Badge type="info" text="Apache 2.0" />

Z-Image is a 6-billion-parameter image generation family from Alibaba's Tongyi-MAI lab. **Z-Image-Turbo**, released November 26, 2025, is a distilled model that generates in about 8 steps and, according to its developers, fits within 16 GB of VRAM. **Z-Image**, the undistilled base model, followed on January 27, 2026.

::: tip Quick Take
Use Turbo for fast generation (CFG off, no negative prompt). Use the base model when you want negative prompts, more variety between seeds, or a target for LoRA training. Both are Apache 2.0.
:::

## At A Glance

| Property | Z-Image / Z-Image-Turbo |
| --- | --- |
| Developer | Tongyi-MAI (Alibaba) |
| Backbone | 6B single-stream DiT ("S3-DiT") |
| Text encoder | Qwen3-4B |
| VAE | FLUX.1 VAE (16 latent channels) |
| License | Apache 2.0 |
| Weights | [`Tongyi-MAI/Z-Image-Turbo`](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo), [`Tongyi-MAI/Z-Image`](https://huggingface.co/Tongyi-MAI/Z-Image) |

In a single-stream design, text tokens and image tokens are joined into one sequence and processed by the same transformer blocks, rather than in separate streams as in MMDiT models.

## Turbo Versus Base

| | Z-Image-Turbo | Z-Image (base) |
| --- | --- | --- |
| Distilled | Yes (8 model evaluations) | No |
| CFG | Off (guidance 0) | 3.0–5.0 |
| Negative prompt | Not supported | Supported |
| Seed variety | Lower | Higher |
| Fine-tuning | Not intended | Intended |

The developers describe Turbo as strong at photorealism and bilingual (English and Chinese) text rendering. The base model trades speed for flexibility: full classifier-free guidance, negative prompts, and a better starting point for LoRAs and ControlNets.

**Planned variants.** The official repository lists **Z-Image-Omni-Base** (generation and editing) and **Z-Image-Edit** (instruction-based editing) as "to be released". Check the [Tongyi-MAI organization](https://huggingface.co/Tongyi-MAI) for current status.

## Recommended Settings

**Z-Image-Turbo** (model card):

- 9 inference steps in Diffusers, which results in 8 model evaluations.
- Guidance 0. The model card states that guidance should be 0 for Turbo models.
- 1024×1024.

ComfyUI's official template uses 8 steps, CFG 1, the `res_multistep` sampler, the `simple` scheduler, and a shift of 3.

**Z-Image base** (model card):

- 28–50 steps.
- Guidance 3.0–5.0.
- 512×512 to 2048×2048 total pixel area, any aspect ratio.

ComfyUI's template starts at 25 steps, CFG 4, with the same sampler and scheduler.

## Compatibility

- **Not a FLUX.1 model.** Z-Image uses the FLUX.1 VAE, so its latents look like FLUX.1 latents, but the transformer and text encoder are different. FLUX.1 LoRAs do not apply.
- **Not interchangeable with other Qwen3-encoder models.** [FLUX.2 [klein] 4B](./flux-2.md) also uses a Qwen3 4B encoder, but the diffusion models are unrelated.
- **Turbo vs base LoRAs.** LoRAs are generally trained on the base model; how well a given LoRA works on Turbo depends on how it was trained. Check its notes.
- Alibaba's PAI team, a separate group, has released ControlNet and LoRA add-ons for Z-Image.

## Hardware

The model card says Turbo "fits comfortably within 16G VRAM consumer devices". Comfy-Org publishes BF16 weights (about 11.5 GB), smaller int8 weights, and quantized Qwen3-4B encoders. Community runtimes report running on less VRAM with heavier offloading; those are community claims, not official figures. See [Out Of Memory](../troubleshooting/out-of-memory.md).

## Tool Support

- **ComfyUI:** native support, with official templates for Turbo and base.
- **Diffusers:** `ZImagePipeline`.
- Community GGUF builds exist; the developers do not publish GGUF files themselves.

## License

Both released models are Apache 2.0, which permits commercial use. As always, check the model card for any additional notices and verify the license of any LoRA or fine-tune you add.

## Related Pages

- [Model Families](./model-families.md)
- [Qwen-Image](./qwen-image.md)
- [Classifier-Free Guidance](../theory/classifier-free-guidance.md)
- [Samplers And Schedulers](../concepts/samplers-and-schedulers.md)
