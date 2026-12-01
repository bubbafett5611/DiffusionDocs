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

All three variants have been released, each with several point versions. The model card recommends starting with Turbo.

- **Anima Turbo**: a distilled variant that runs in far fewer steps.
- **Anima Aesthetic**: a fine-tune aimed at a more consistent default art style.
- **Anima Base**: the undistilled base model. Best starting point for LoRA training.

Official LoRAs, including a Turbo LoRA for the base model, are published in [`circlestone-labs/Anima-Official-LoRAs`](https://huggingface.co/circlestone-labs/Anima-Official-LoRAs).

## How It Differs From SDXL Anime Models

Many anime workflows use SDXL derivatives such as Illustrious-XL or NoobAI-XL. Anima shares their tag-based prompting habits but little else:

- **Different backbone.** Anima is a Cosmos-Predict2 diffusion transformer, not a UNet.
- **Different text encoder.** A small language model (Qwen3 0.6B) replaces CLIP, with an adapter that maps its output into the diffusion model. Natural-language descriptions work alongside tags.
- **Different latent space.** The 16-channel Qwen-Image VAE is not interchangeable with the 4-channel SD/SDXL VAE.

The practical consequence: existing SDXL LoRAs, embeddings, and ControlNets will not work. Use adapters trained specifically for Anima.

## Recommended Settings

These come from the model card. They are starting points, not limits.

| Variant | Steps | CFG |
| --- | --- | --- |
| Base, Aesthetic | 30–50 | 4–5 |
| Turbo | 8–12 | 1 |

- Resolution from 512×512 to 1536×1536; around 1 megapixel (such as 1024×1024) is a safe default.
- The model card names `er_sde` as the default sampler, for a neutral style with flat colors and sharp lines. It also lists `euler_a`, `dpmpp_2m_sde_gpu`, and `euler` as options.
- ComfyUI's official templates use the `simple` scheduler.

With CFG at 1, negative prompts have no effect. See [Classifier-Free Guidance](../theory/classifier-free-guidance.md).

## Prompting

Anima was trained on Danbooru-style tags, natural-language captions, and combinations of the two.

- Write tags in lowercase with spaces instead of underscores, for example `long hair` rather than `long_hair`. Score tags such as `score_7` are the exception.
- The model card suggests this tag order: quality/meta/year/safety tags, subject count (`1girl`, `1boy`), character, series, artist, then general tags.
- Prefix artist names with `@`.
- You can follow tags with a natural-language sentence for composition or details tags express poorly.

The model card suggests starting prompts with a quality prefix and using a matching negative prompt:

```text
masterpiece, best quality, score_7, safe,
```

```text
worst quality, low quality, score_1, score_2, score_3, artist name, blurry, jpeg artifacts, chromatic aberration
```

Do not use `score_` tags with Anima Aesthetic; the card advises against it.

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
Anima is released under the CircleStone Labs Non-Commercial License. Because it is derived from Cosmos-Predict2, NVIDIA's Open Model License terms also apply to it as a derivative model. According to the model card and license, generated images may be used commercially, such as for selling images or paid commissions. Running the model as a paid API or platform, or embedding it in a monetized product, requires a separate commercial license. The license has been revised over time, so read the current version on the model card before any commercial use.
:::

## Related Pages

- [Model Families](./model-families.md)
- [Lumina-Image 2.0 And Neta Lumina](./lumina-image-2.md)
- [Model Compatibility](./compatibility.md)
- [LoRA Compatibility](../../guides/loras/compatibility.md)
- [Model-Specific Behavior](../../guides/prompting/model-specific-behavior.md)
