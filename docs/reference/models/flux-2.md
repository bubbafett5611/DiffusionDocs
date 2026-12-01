---
description: FLUX.2 is Black Forest Labs' second-generation image family, with built-in multi-reference editing. Covers FLUX.2 [dev], the small [klein] models, hosted tiers, settings, and licenses.
---

# FLUX.2 <Badge type="info" text="text-to-image + editing" />

FLUX.2 is Black Forest Labs' (BFL) second-generation image model family, announced on November 25, 2025. Every FLUX.2 model handles text-to-image generation, single-reference editing, and multi-reference editing in one model. It is a new architecture with a new latent space, not an update of FLUX.1.

::: tip Quick Take
FLUX.2 [dev] is a large (32B) open-weight model for high-end hardware. The [klein] models (4B and 9B, January 2026) bring the same family to consumer GPUs, and the 4B versions are Apache 2.0. FLUX.1 LoRAs, VAEs, and text encoders do not carry over.
:::

## Variants

| Variant | Weights | Size | License |
| --- | --- | --- | --- |
| [dev] | Open (gated) | 32B | FLUX Non-Commercial |
| [klein] 4B / 4B Base | Open | ~4B | Apache 2.0 |
| [klein] 9B / 9B Base | Open (gated) | ~9B | FLUX Non-Commercial |
| [pro], [flex], [max] | Hosted only | Not published | BFL API terms |

- **Distilled vs Base.** The plain [klein] models are step- and guidance-distilled for about 4 steps. The **Base** versions are undistilled: slower, but more varied and better suited to fine-tuning and LoRA training.
- **[klein] 9B KV** is a distilled 9B variant that caches reference-image computations to speed up multi-reference editing.
- **Hosted tiers.** [pro] is the general API model, [flex] exposes steps and guidance, and [max] is BFL's highest-quality tier. BFL lists web-search grounding as a [max]-only feature.

::: info Newer BFL Models
BFL has since released [FLUX 3](./flux-3.md). BFL's current prompting guides describe FLUX 3, so check which family a BFL documentation page covers before applying its advice to FLUX.2.
:::

## Architecture

| Property | FLUX.2 [dev] | FLUX.2 [klein] |
| --- | --- | --- |
| Backbone | Rectified-flow transformer | Rectified-flow transformer |
| Text encoder | Mistral Small 3.2 24B | Qwen3 4B (4B) / Qwen3 8B (9B) |
| VAE | FLUX.2 VAE, 32 channels | FLUX.2 VAE, 32 channels |

The FLUX.2 VAE was retrained from scratch and is released under Apache 2.0. BFL also publishes a smaller distilled decoder ("FLUX.2 Small Decoder") that it says decodes about 1.4× faster with less VRAM.

### Why FLUX.1 Adapters Do Not Work

BFL does not state this as a single rule, but the published configurations make it clear:

- different latent space (32 channels vs FLUX.1's 16)
- different text encoders (Mistral or Qwen3 vs CLIP-L + T5-XXL)
- different transformer block layout and dimensions

Treat FLUX.2 as its own family for LoRAs, ControlNets, and VAEs. See [Model Compatibility](./compatibility.md).

## Recommended Settings

| Model | Steps | Guidance | Notes |
| --- | --- | --- | --- |
| [dev] | 50 (28 as a trade-off) | 4 | Distilled guidance, no negative prompt |
| [klein] distilled | 4 | 1 | CFG off |
| [klein] Base | 50 | 4 | True CFG |

Settings come from the official model cards. ComfyUI's official templates use fewer steps for [dev] and [klein] Base (20 each) with the `euler` sampler and the Flux2Scheduler, at 1024×1024.

- **[dev]** is guidance-distilled. Its guidance value is a model input, like FLUX.1 [dev], so negative prompts are not used.
- **[klein] Base** runs true classifier-free guidance, so it is slower per step but can use a negative prompt in tools that expose one.
- See [Classifier-Free Guidance](../theory/classifier-free-guidance.md) for the difference.

## Prompting

From BFL's FLUX.2 prompting documentation:

- Write in **prose**, not keyword lists. Describe subject, setting, lighting, and style in sentences.
- Put text you want rendered in the image inside **quotation marks**.
- **Hex colors** work when tied to an object, such as "the mug in color #FF0000". Vague references like "use #FF0000 somewhere" are less reliable.
- **Structured JSON prompts** are supported as an option for complex scenes, sent as a string in the prompt field. Natural language works better for quick iteration.
- English gives the most precise results, though other languages work.

FLUX.2 [dev] benefits from prompt **upsampling**: rewriting a short prompt into a detailed one with a language model before generation. [klein] does not upsample; what you write is what the model receives.

## Editing And References

Every FLUX.2 model can take reference images alongside the prompt to edit an image, keep a character or product consistent, or transfer a style, without training a LoRA. Limits differ by model:

- [dev]: BFL recommends at most 6 references.
- [klein] via BFL's API: up to 4.
- Hosted [pro]/[flex]/[max]: up to 8 via API.

In ComfyUI, references are added with `ReferenceLatent` nodes; see the official editing templates.

## Hardware

- **[dev]** at full precision needs data-center-class VRAM according to BFL. Practical local use relies on quantized builds: BFL publishes NVFP4 weights, Comfy-Org publishes FP8 weights, and the 24B text encoder is itself very large.
- **[klein] 9B**: about 29 GB VRAM according to its model card.
- **[klein] 4B**: the model card and blog say about 13 GB VRAM, while other official sources report lower figures. Expect it to fit on 12–16 GB consumer GPUs with quantization.
- BFL publishes FP8 and NVFP4 versions of all [klein] models.

See [Out Of Memory](../troubleshooting/out-of-memory.md) for general strategies.

## Tool Support

- **ComfyUI:** native support for [dev] and [klein], with official templates for text-to-image and editing.
- **Diffusers:** `Flux2Pipeline` for [dev]; `Flux2KleinPipeline` and related pipelines for [klein].
- **LoRA training:** BFL recommends [klein] Base or [dev] as training targets, not the distilled [klein] models.

## License

::: warning Check Which License Applies
- **[klein] 4B, 4B Base, and the VAE:** Apache 2.0.
- **[dev] and all [klein] 9B variants:** FLUX Non-Commercial License. The weights may not be used for revenue-generating activity or in products that interact with end users without a commercial license from BFL. The license also requires content filtering or output review.

The Non-Commercial License has a clause permitting commercial use of outputs and a separate clause restricting commercial use of data produced by the model. Read the [license text](https://github.com/black-forest-labs/flux2/tree/main/model_licenses) yourself, or ask BFL, before relying on outputs commercially.
:::

## Related Pages

- [Model Families](./model-families.md)
- [FLUX.1 Krea [dev]](./flux-1-krea-dev.md)
- [Chroma](./chroma.md)
- [Licensing And Sources](./licensing-and-sources.md)
