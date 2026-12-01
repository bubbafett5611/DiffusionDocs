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
- **search the web** to ground images in current information (some FLUX 3 Image, FLUX.2 [max], and Microsoft models do this)
- apply **safety filters** to prompts and outputs
- **post-process** results
- silently **update** the model behind a name

This is why a hosted result is best understood as system behavior. See [Model-Specific Behavior](../../guides/prompting/model-specific-behavior.md#hosted-tools).

### Common Missing Controls

Many hosted APIs do not offer a seed, a negative prompt, or a guidance scale. Black Forest Labs' FLUX 3 Image API, for example, has no negative-prompt or seed field and expands prompts automatically. Write prompts positively ("an empty street") rather than relying on exclusions ("no people"), and expect variation between runs.

### Content Credentials

Some providers attach provenance information to generated images, such as C2PA Content Credentials metadata or invisible watermarks like Google's SynthID. Practices differ by provider and product and change over time. Metadata can also be stripped when an image is edited or re-saved, so its absence does not prove an image is not AI-generated.

## Current Models

This table lists widely used hosted models and the versions current as of December 2026. Hosted models change quickly; check the provider's own documentation for current versions, capabilities, and terms.

| Provider | Model | Notes |
| --- | --- | --- |
| OpenAI | GPT Image 2.6 | In ChatGPT and the API; generation and multi-image editing |
| Google | Nano Banana (Gemini image models) | Gemini app and API; generation and conversational editing |
| Midjourney | V8.x | Web and Discord; strong aesthetics, style references |
| Black Forest Labs | FLUX 3 Image, FLUX.2 [pro]/[flex]/[max] | API; open-weight siblings exist |
| ByteDance | Seedream 5.5 | API via BytePlus and partners |
| Ideogram | Ideogram 4.6 | Known for typography; older Ideogram 4 has open weights |
| Recraft | Recraft V4.x | Raster and editable vector (SVG) output |
| Krea | Krea 3 | Editing-focused; Krea 2 has open weights |
| Microsoft | MAI-Image 2.x | Microsoft Foundry and partners |
| xAI | Grok Imagine Image 2.0 | Grok apps and API |

Additional hosted models include Meta's Muse Image, Alibaba's Qwen Image 3.0 Pro, Kling Image, Luma's Uni-1, and Tencent's HY Image. Many hosted models are also resold through aggregator platforms and are available as partner nodes in ComfyUI.

### Notes On Selected Models

**FLUX 3 Image** (Black Forest Labs, October 2026) generates and edits from one endpoint, accepts up to 10 reference images, supports bounding-box layout inside the prompt, and offers output up to 4K. A smaller open-weight version, [FLUX 3 Image Klein](../models/flux-3.md), can run locally.

**Krea 3** (Krea, October 2026) is an editing-focused model with native 2K output, multi-reference editing, and style references. Krea's own pages give different maximum reference counts, so check the current documentation. Krea's earlier [Krea 2](../models/krea-2.md) and [FLUX.1 Krea [dev]](../models/flux-1-krea-dev.md) are open-weight.

**Ideogram 4.6** is hosted-only. Ideogram's [open-weight Ideogram 4](../models/ideogram-4.md) is an earlier, separately licensed release.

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
