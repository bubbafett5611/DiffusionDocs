---
description: Anima is an open-weight anime and illustration model from CircleStone Labs, built on NVIDIA Cosmos-Predict2 with a Qwen3 text encoder. Architecture, settings, prompting, and license notes.
---

# Anima <Badge type="info" text="anime / illustration" />

Anima is an open-weight text-to-image model focused on anime and illustration, released by CircleStone Labs in collaboration with Comfy Org. It is a roughly 2-billion-parameter diffusion transformer derived from NVIDIA's Cosmos-Predict2-2B-Text2Image, not from SDXL or FLUX.1.

::: tip Quick Take
Anima accepts Danbooru-style tags, natural language, or a mix of both. It is small enough for modest GPUs, but it is its own architecture: SDXL, Pony, Illustrious, and FLUX.1 LoRAs do not apply to it.
:::

## At A Glance

| Property | Anima |
| --- | --- |
| Developer | CircleStone Labs, with Comfy Org |
| Base | NVIDIA Cosmos-Predict2-2B-Text2Image |
| Size | ~2B parameters |
| Text encoder | Qwen3 0.6B (base) |
| VAE | Qwen-Image VAE (16 latent channels) |
| Native size | ~1 megapixel |
| Weights | Open: [`circlestone-labs/Anima`](https://huggingface.co/circlestone-labs/Anima) |

The 1.0 base release followed earlier preview checkpoints. Several re-uploads use the same name on Hugging Face; the `circlestone-labs` repository is the official source.

## Variants

The model card describes several variants. Check the card for the current release status of each, because previews and later variants were published at different times.

- **Anima Base**: the general-purpose base model. Best starting point for LoRA training.
- **Anima Aesthetic**: a fine-tune aimed at a more consistent default art style.
- **Anima Turbo**: a distilled variant that runs in far fewer steps.

## How It Differs From SDXL Anime Models

Many anime workflows use SDXL derivatives such as Illustrious-XL or NoobAI-XL. Anima shares their tag-based prompting habits but little else:

- **Different backbone.** Anima is a Cosmos-Predict2 diffusion transformer, not a UNet.
- **Different text encoder.** A small language model (Qwen3 0.6B) replaces CLIP, with an adapter that maps its output into the diffusion model. Natural-language descriptions work alongside tags.
- **Different latent space.** The 16-channel Qwen-Image VAE is not interchangeable with the 4-channel SD/SDXL VAE.

The practical consequence: existing SDXL LoRAs, embeddings, and ControlNets will not work. Use adapters trained specifically for Anima.

## Recommended Settings

These come from the model card and the official ComfyUI template for Anima Base 1.0. They are starting points, not limits.

| Variant | Steps | CFG | Sampler |
| --- | --- | --- | --- |
| Base | 30–50 | 4–5 | `er_sde` |
| Turbo / Aesthetic | 8–12 | 1 | `euler` |

- Resolution around 1 megapixel, such as 1024×1024 or 896×1152.
- The official ComfyUI template uses the `simple` scheduler.
- According to the model card, `er_sde` gives a neutral style with flat colors and sharp lines, while `euler` is somewhat more varied.

With CFG at 1, negative prompts have no effect. See [Classifier-Free Guidance](../theory/classifier-free-guidance.md).

## Prompting

Anima was trained on Danbooru-style tags, natural-language captions, and combinations of the two.

- Write tags in lowercase with spaces instead of underscores, for example `long hair` rather than `long_hair`. Score tags such as `score_7` are the exception.
- The model card suggests this tag order: quality/meta/year/safety tags, subject count (`1girl`, `1boy`), character, series, artist, then general tags.
- You can follow tags with a natural-language sentence for composition or details tags express poorly.

The official ComfyUI template uses this negative prompt for the base model:

```text
worst quality, low quality, score_1, score_2, score_3, blurry, jpeg artifacts, sepia
```

The [Booru Tag Browser](../../booru-tag-browser.md) can help you check tag spelling and popularity. The model's anime training data has a stated knowledge cutoff of September 2025, so newer characters or series may be unknown.

## Known Limitations

The model card states:

- It is aimed at anime and illustration; photorealism is not a goal.
- Text rendering is limited. Single words often work and short phrases sometimes do, but longer text usually fails.

## Tool Support

- **ComfyUI**: native support, with official workflow templates. Load the diffusion model, the `qwen_3_06b_base` text encoder, and the `qwen_image_vae` as separate files.
- **Diffusers**: community conversions exist; check whether your tool supports them before relying on them.

## License

::: warning Non-Commercial Weights
Anima is released under the CircleStone Labs Non-Commercial License. Because it is derived from Cosmos-Predict2, NVIDIA's Open Model License terms also apply. According to the model card, generated images may be used commercially, but serving the model in a paid service, selling derivative weights, or powering a monetized product requires a separate commercial license. Read the license on the model card before any commercial use.
:::

## Related Pages

- [Model Families](./model-families.md)
- [Model Compatibility](./compatibility.md)
- [LoRA Compatibility](../../guides/loras/compatibility.md)
- [Model-Specific Behavior](../../guides/prompting/model-specific-behavior.md)
