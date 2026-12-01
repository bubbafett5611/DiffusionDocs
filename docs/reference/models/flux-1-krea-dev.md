---
description: FLUX.1 Krea [dev] is an open-weight, FLUX.1 [dev]-compatible model from Black Forest Labs and Krea tuned for natural photographic aesthetics. Settings, compatibility, and license notes.
---

# FLUX.1 Krea [dev] <Badge type="info" text="FLUX.1 family" />

FLUX.1 Krea [dev] is an open-weight text-to-image model released on July 31, 2025 by Black Forest Labs (BFL) and Krea. It is a 12-billion-parameter rectified-flow transformer that uses the same architecture as FLUX.1 [dev], post-trained by Krea for a more natural, less "AI-looking" aesthetic.

::: tip Quick Take
Treat it as a FLUX.1 [dev] checkpoint with a different look. It loads wherever FLUX.1 [dev] works, uses the same text encoders and VAE, and carries the same non-commercial weight license.
:::

## At A Glance

| Property | FLUX.1 Krea [dev] |
| --- | --- |
| Developers | Black Forest Labs and Krea |
| Architecture | FLUX.1 [dev] (12B rectified-flow transformer) |
| Text encoders | CLIP-L, T5-XXL |
| VAE | FLUX.1 VAE (`ae.safetensors`) |
| Weights | Open: [`black-forest-labs/FLUX.1-Krea-dev`](https://huggingface.co/black-forest-labs/FLUX.1-Krea-dev) |

## Where It Comes From

Krea describes it as the open version of Krea 1, Krea's earlier hosted model. BFL supplied a raw, pre-trained, guidance-distilled FLUX.1 base, and Krea did the aesthetic post-training. The stated goal is to avoid common "AI look" traits such as blown-out highlights and overly smooth, glossy surfaces, in favor of natural detail.

Because it starts from the FLUX.1 [dev] lineage rather than from Krea 2, it is a different model from [Krea 2](./krea-2.md) despite the shared name.

## Recommended Settings

From the official [flux-krea repository](https://github.com/krea-ai/flux-krea):

- **Resolution:** between 1024 and 1280 pixels per side.
- **Steps:** 28–32.
- **Guidance:** 3.5–5.0.

The guidance value here is FLUX.1's *distilled guidance*, not classic classifier-free guidance. In ComfyUI, set it with the FluxGuidance node and keep the sampler's CFG at 1. The official ComfyUI template uses 20 steps, the `euler` sampler, and the `simple` scheduler as a faster default.

With CFG at 1, negative prompts do nothing unless your workflow deliberately adds true CFG back. See [Classifier-Free Guidance](../theory/classifier-free-guidance.md).

## Prompting

Prompt it like FLUX.1 [dev]: natural-language descriptions rather than tag lists. Because the model already biases toward photographic realism, generic quality boosters ("masterpiece, best quality, 8k") are not needed and can push results back toward the polished look it was tuned to avoid. Describe lighting, camera, materials, and setting directly.

## Compatibility

- **Tools:** described by its developers as a drop-in replacement wherever FLUX.1 [dev] is supported, including ComfyUI (native template) and Diffusers (`FluxPipeline`).
- **LoRAs:** FLUX.1 [dev] LoRAs are architecturally compatible and usually load. How well they transfer varies, because the weights have shifted. Test each LoRA at a moderate weight.
- **Not compatible:** SD 1.5, SDXL, SD 3.5, Krea 2, and Anima adapters.

## License

::: warning Non-Commercial Weights
FLUX.1 Krea [dev] uses the FLUX.1 [dev] Non-Commercial License. The model and its derivatives are limited to non-commercial use unless you obtain a commercial license from BFL. The license allows outputs to be used for any purpose, including commercially, but not to train a model that competes with FLUX.1 [dev]. Read the [license text](https://github.com/black-forest-labs/flux/blob/main/model_licenses/LICENSE-FLUX1-dev) for the exact terms.
:::

## Related Pages

- [Model Families: FLUX.1](./model-families.md#flux-1)
- [Krea 2 And Krea 2 Turbo](./krea-2.md)
- [Model Compatibility](./compatibility.md)
- [Licensing And Sources](./licensing-and-sources.md)
