---
description: Overview of hosted, closed-weight image models such as GPT Image, Google's Nano Banana, Midjourney, FLUX 3 Image, Seedream, Ideogram, and Krea 3, and how hosted models differ from running open weights locally.
---

# Hosted Image Models

Hosted image models run on a company's servers and are used through an app, website, or API. Their weights are not published, so you cannot download, fine-tune, or inspect them. Many of the most capable image systems are hosted-only, and several companies offer both hosted models and separate open-weight releases.

::: tip Quick Take
Hosted models are convenient and often strong at text rendering, editing, and following complex instructions. In exchange, you get fewer controls, less reproducibility, and behavior that can change without notice. Compare them by what you need to control, not only by output quality.
:::

## How Hosted Models Differ

| Topic | Hosted Model | Local Open Weights |
| --- | --- | --- |
| Hardware | None needed | Your GPU and memory |
| Controls | Limited to what the service exposes | Full: sampler, steps, CFG, seed, LoRAs |
| Reproducibility | Often not exact; models may change | Repeatable with saved settings |
| Customization | Style references; sometimes fine-tuning services | LoRAs, fine-tunes, custom workflows |
| Terms | Service terms of use | Model license |

Hosted systems are more than a single checkpoint. They often:

- **rewrite prompts** with a language model before generating
- **search the web** to ground images in current information (FLUX 3 Image, FLUX.2 [max], MAI-Image-2.6, and Luma Uni-1 can do this)
- apply **safety filters** to prompts and outputs
- **post-process** results
- silently **update** the model behind a name

This is why a hosted result is best understood as system behavior. See [Model-Specific Behavior](../../guides/prompting/model-specific-behavior.md#hosted-tools).

### Common Missing Controls

Many hosted APIs do not offer a seed, a negative prompt, or a guidance scale. OpenAI's GPT Image 2.6 and BFL's FLUX 3 Image have neither a seed nor a negative prompt, and Google's Nano Banana 2.1 returns an error if you set a seed. Others, such as Ideogram 4.6 and Recraft V4.1, do accept a seed. Write prompts positively ("an empty street") rather than relying on exclusions ("no people"), and expect variation between runs.

### Content Credentials

Some providers attach provenance information to generated images, such as C2PA Content Credentials metadata or invisible watermarks like Google's SynthID. Google documents C2PA support for its Nano Banana models, and Microsoft documents C2PA and watermarking for some MAI-Image models. Practices differ by provider, product, and model version, and change over time. Metadata can also be stripped when an image is edited or re-saved, so its absence does not prove an image is not AI-generated.

## Current Models

The table lists widely used hosted models and the versions current as of December 1, 2026. Details below come from each provider's own documentation where it could be read; rows marked "not verified" could not be checked against a provider page. Hosted models change quickly, so confirm current versions and terms with the provider.

| Provider | Current Model | Highlights |
| --- | --- | --- |
| OpenAI | GPT Image 2.6 (Nov 2026) | 16-image edits, transparency, SVG and GIF output |
| Google | Nano Banana 2.1 (Oct 2026) | 14 references, up to 4K, C2PA |
| Black Forest Labs | FLUX 3 Image (Oct 2026) | 10 references, bounding boxes, up to 4K |
| ByteDance | Seedream 5.5 (Nov 2026) | Native transparency, stable multi-round edits |
| Ideogram | Ideogram 4.6 (Nov 2026) | Typography, up to 4K, Precise Edit |
| Recraft | Recraft V4.1 (May 2026) | SVG vector output, style references |
| Krea | Krea 3 (Oct 2026) | Editing-focused, native 2K |
| Microsoft | MAI-Image-2.7 (preview, Nov 2026) | Transparency, 5 references |
| Meta | Muse Image (Jul 2026) | In Meta AI, Instagram, WhatsApp |
| Luma | Uni-1.1 | 9 references, RGBA layers |
| Midjourney | V8 series | Not verified |
| xAI | Grok Imagine | Not verified |

Kling and Alibaba (Qwen) also offer hosted image models; their current API details could not be verified from provider pages.

### OpenAI: GPT Image 2.6

Announced November 4, 2026 as "Images 2.6", in ChatGPT, Codex, and the API. Two API models: `gpt-image-2.6-sunburst` for detail and editing, and `gpt-image-2.6-flare` for fast iteration. Both use the Images API (generations and edits) and, per their model pages, are not available through the Responses API.

- **Editing:** up to 16 input images, masks, and markup-guided edits from an annotation overlay.
- **Sizes:** custom width and height in multiples of 16, aspect ratios from 1:3 to 3:1, up to 3840×2160.
- **Output:** transparent backgrounds (PNG or WebP), SVG (generation only), and animated GIF (2–16 frames).
- **Controls:** quality levels and a `complexity` setting. No seed, negative prompt, or style-reference parameter.

### Google: Nano Banana (Gemini Image)

Google's image models are branded Nano Banana and run on Gemini:

- **Nano Banana 2.1** (`gemini-nano-banana-2.1`), generally available October 6, 2026 on Vertex AI.
- **Nano Banana 2** (`gemini-3.1-flash-image`), announced February 26, 2026.
- **Nano Banana Pro** (`gemini-3-pro-image`).
- **Nano Banana 2 Lite** (`gemini-3.1-flash-lite-image`), June 2026, 1K output only.

Nano Banana 2.1 accepts up to 14 images per prompt, outputs 1K, 2K, or 4K at 14 aspect ratios from 1:8 to 8:1, and does **not** support a seed (setting one returns an error). Google documents C2PA Content Credentials support, and describes pairing them with SynthID watermarks. The models are available in the Gemini app, Search, Flow, and Google's APIs. Google's older Imagen 3 and 4 endpoints are listed as discontinued on Vertex AI.

### Black Forest Labs: FLUX 3 Image

Released October 1, 2026. One endpoint handles generation and editing, with up to 10 reference images, bounding-box layout inside the prompt, web-search grounding (on by default), and output up to 4K. It has no negative-prompt, seed, or guidance field. FLUX.2 [pro], [flex], and [max] remain available. Open-weight siblings: [FLUX 3 Image Klein](../models/flux-3.md) and [FLUX.2](../models/flux-2.md).

### ByteDance: Seedream 5.5

Released November 9, 2026 and available in ByteDance's Dola app and BytePlus. ByteDance highlights native RGBA output with full or partial transparency, pixel-level preservation of unedited regions across many rounds of editing, improved small-text rendering, and reference-image input. A Pro version was announced as forthcoming.

### Ideogram 4.6

Released November 19, 2026, with Generate and Precise Edit (masked editing) endpoints.

- Output up to 4K; custom sizes up to 16.7 MP with ratios from 1:6 to 6:1.
- Up to 5 reference images.
- Transparent, opaque, or automatic backgrounds.
- Seed is supported. Negative prompts and style references are not available on 4.6 (they remain on Ideogram 3.0).

Ideogram's [open-weight Ideogram 4](../models/ideogram-4.md) is an earlier, separately licensed release.

### Recraft V4.1

Released May 14, 2026 and the default model in Recraft's API. Raster output is 1K (2K for Pro variants), and **vector variants output editable SVG**, a capability Recraft has offered since V4. Controls include a random seed, up to 10 style-reference images, saved styles, and color settings. Negative prompts are not supported on V4.1.

### Krea 3

Released October 15, 2026. An editing-focused model with native 2K output, multi-reference editing, consistency for products, characters, and text, and style references. Krea's own pages give different maximum reference counts (6 or 8). Krea's earlier [Krea 2](../models/krea-2.md) and [FLUX.1 Krea [dev]](../models/flux-1-krea-dev.md) are open-weight.

### Microsoft: MAI-Image

**MAI-Image-2.7** and **2.7-Flash** entered public preview in Microsoft Foundry in November 2026 (model version 2026-11-02), adding transparent backgrounds. They accept up to 5 reference images and output PNG. They are also available through partners and are the default family in Bing Image Creator. The earlier **MAI-Image-2.6** (September 2026 in Foundry) added optional web grounding. Microsoft's provenance documentation lists C2PA and invisible watermarking for MAI-Image 2.5 models; it did not yet list 2.6 or 2.7.

### Other Providers

- **Meta Muse Image** (July 7, 2026): Meta Superintelligence Labs' first image model, in Meta AI, Instagram, and WhatsApp, with multi-photo blending and sketch-on-image editing.
- **Luma Uni-1.1**: API models `uni-1` and `uni-1-max`, up to 9 reference images (8 when editing), editing, web-search grounding, and RGBA layer output.
- **Midjourney** and **xAI (Grok Imagine)**: current version details could not be verified from provider pages for this page. See Midjourney's and xAI's documentation.

## Choosing Between Hosted And Local

Choose a hosted model when:

- you lack a capable GPU
- you need strong text rendering or complex editing quickly
- you want conversational iteration without building a workflow

Choose open weights when:

- you need exact reproducibility or full control over settings
- you want LoRAs, fine-tuning, or custom pipelines
- privacy, offline use, or stable long-term behavior matters
- the license fits your use case

See [Hosted Or Local?](../../guides/getting-started/hosted-or-local.md) for a beginner-oriented comparison.

::: warning Check Terms Separately
Hosted services have their own terms for commercial use, content ownership, data retention, and whether your inputs may be used for training. These are separate from any open-weight license the same company publishes. Read the current terms for the plan you use.
:::

## Related Pages

- [Generation Tools](./generation-tools.md)
- [Model Families](../models/model-families.md)
- [Licensing And Sources](../models/licensing-and-sources.md)
