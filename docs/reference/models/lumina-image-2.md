---
description: Lumina-Image 2.0 is a 2.6B Apache 2.0 image model with a Gemma-2-2B text encoder, and the base of the Neta Lumina and NetaYume anime fine-tunes. Settings, system prompts, and tag prompting.
---

# Lumina-Image 2.0 And Neta Lumina <Badge type="info" text="anime fine-tunes" />

Lumina-Image 2.0 is a 2.6-billion-parameter open image model from Alpha-VLLM, released in January 2025 under Apache 2.0. On its own it is a compact general-purpose model; its larger influence is as the base for **Neta Lumina** and **NetaYume Lumina**, anime models that accept both Danbooru tags and natural language.

::: tip Quick Take
Lumina-family models expect a short **system prompt** in front of your prompt, such as "You are an assistant designed to generate anime images based on textual prompts. &lt;Prompt Start&gt;". They are small enough for 8 GB GPUs but are a separate architecture, so SDXL and Anima LoRAs do not apply.
:::

## Lumina-Image 2.0

| Property | Lumina-Image 2.0 |
| --- | --- |
| Developer | Alpha-VLLM (Shanghai AI Laboratory and partners) |
| Backbone | "Unified Next-DiT", 2.6B parameters |
| Text encoder | Gemma-2-2B (base model) |
| VAE | FLUX.1 VAE (16 latent channels) |
| License | Apache 2.0 |
| Weights | [`Alpha-VLLM/Lumina-Image-2.0`](https://huggingface.co/Alpha-VLLM/Lumina-Image-2.0) |

The Hugging Face card says "2 billion parameters", but the official GitHub model table, the technical report, and the weight files all indicate about 2.6B.

Like other single-stream designs, Lumina processes text and image tokens as one joint sequence. The Gemma-2-2B text encoder is a small language model rather than CLIP, which lets the model follow longer descriptions. Gemma has its own Google license terms.

**Settings.** The official Diffusers example uses 50 steps, CFG 4.0, and 1024×1024, with CFG truncation and normalization options. ComfyUI's example workflow uses 25 steps, CFG 4, the `res_multistep` sampler, and a shift of 6. Its notes describe shift 6 with 36 steps as the official setting, with shift 3 at 20 steps as an alternative.

## The System Prompt

Lumina 2 was trained with a system prompt prepended to captions. ComfyUI's `CLIPTextEncodeLumina2` node formats prompts as:

```text
{system prompt} <Prompt Start> {your prompt}
```

and offers two official system prompts, for example:

```text
You are an assistant designed to generate high-quality images with the highest degree of image-text alignment based on textual prompts.
```

ComfyUI's notes say the model still works if you change or remove the system prompt, but the anime fine-tunes publish their own versions and recommend using them.

## Neta Lumina

**Neta Lumina** by Neta.art Lab is a full fine-tune of Lumina-Image 2.0 on more than 13 million anime-style images.

- **Weights:** [`neta-art/Neta-Lumina`](https://huggingface.co/neta-art/Neta-Lumina) (v1.0 is the recommended release), Apache 2.0.
- **Prompting:** Danbooru tags and natural language, with Chinese, English, and Japanese recommended. The developers also list furry, Guofeng (Chinese traditional style), and pet images as supported styles.
- **Settings (model card):** 30 steps, CFG 4–5.5, `res_multistep` or `euler_ancestral` with the `linear_quadratic` scheduler, around 1024×1024 or taller portrait sizes. The developers state 8 GB of VRAM or more.
- **Tooling:** the developers recommend ComfyUI; their Diffusers notes say Diffusers output does not match ComfyUI quality.

The official workflow uses this positive prefix:

```text
You are an assistant designed to generate anime images based on textual prompts. <Prompt Start>
```

::: info Alpha Checkpoints Use A Different License
The earlier `NetaLumina_Alpha` checkpoints were released with different, more restrictive terms. The v1.0 release is Apache 2.0. Check which repository a checkpoint came from.
:::

## NetaYume Lumina

**NetaYume Lumina** is a community fine-tune of Neta Lumina by an independent developer (Hugging Face user `duongve`), not affiliated with Neta.art. It has gone through several versions, up to v4 in December 2025, and focuses on anime quality and Danbooru character knowledge.

- **Weights:** [`duongve/NetaYume-Lumina-Image-2.0`](https://huggingface.co/duongve/NetaYume-Lumina-Image-2.0), Apache 2.0. Version 3.5 is the one used in ComfyUI's official template.
- **Settings (model card):** CFG 4–7, 40–50 steps, `euler_ancestral` with the normal scheduler or `res_multistep` with `linear_quadratic`.
- **ComfyUI template:** all-in-one checkpoint, 30 steps, CFG 4, `res_multistep`/`simple`, shift 4, 1024×1024.
- **Prompting:** keep the system prefix up to `<Prompt Start>`, then write tags and/or sentences. Prefix artist tags with `@`. A typical tag order is character (series), subject count, description, then `masterpiece, best quality`.

Shift recommendations differ across Lumina-family workflows (6 for Lumina and Neta Lumina, 4 in the NetaYume template). Start from the workflow published for the checkpoint you use.

## Choosing Among Anime Families

| Family | Architecture | Text Encoder | Notes |
| --- | --- | --- | --- |
| SDXL anime (Illustrious, NoobAI, Pony V6) | UNet | CLIP | Largest LoRA ecosystem |
| Neta Lumina / NetaYume | Lumina 2 DiT | Gemma-2-2B | Tags + natural language, Apache 2.0 |
| [Anima](./anima.md) | Cosmos-Predict2 DiT | Qwen3 0.6B | Tags + natural language, non-commercial |

Each family needs its own LoRAs. The [Booru Tag Browser](../../booru-tag-browser.md) helps with tag spelling for all of them.

## Related Pages

- [Anima](./anima.md)
- [Prompt Structure](../../guides/prompting/prompt-structure.md#tags-or-natural-language)
- [Model Families](./model-families.md)
- [Text Encoders](../theory/text-encoders.md)
