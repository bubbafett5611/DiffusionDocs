---
description: Edit images with plain-language instructions and reference images using editing models such as FLUX.1 Kontext, FLUX.2, and Qwen-Image-Edit. When to use them instead of inpainting, and how to get consistent results.
---

# Instruction-Based Editing

Instruction-based editing changes an existing image from a plain-language request, such as "make it night time" or "replace the mug with a glass of water", without drawing a mask. Many editing models also accept extra **reference images**, so you can put a specific person, product, or style into a new scene without training a LoRA.

::: tip Quick Take
Use an editing model when the change is easy to describe in words. Use [inpainting](./inpainting.md) when you need pixel-level control over exactly which region changes. The two combine well: edit broadly first, then inpaint small fixes.
:::

## How It Differs From Other Workflows

| Workflow | What You Provide | Best For |
| --- | --- | --- |
| [Image-to-image](./image-to-image.md) | Image + prompt + strength | Restyling or loosely reworking a whole image |
| [Inpainting](./inpainting.md) | Image + mask + prompt | Precise local fixes |
| Instruction editing | Image + instruction | Targeted changes described in words |
| Multi-reference editing | Several images + instruction | Combining subjects, products, or styles |

Image-to-image works with almost any model because it simply starts denoising from a noised copy of your image. Instruction editing needs a model trained for editing. These models encode the input image as conditioning alongside the instruction, which lets them keep unchanged areas close to the original instead of redrawing everything.

```mermaid
flowchart TD
  A["Input image"] --> C["Editing model"]
  R["References (optional)"] --> C
  B["Instruction"] --> C
  C --> D{"Result OK?"}
  D -->|"Small flaw"| F["Inpaint region"]
  D -->|"Wrong change"| B
```
<!-- diagram id="instruction-editing-flow" caption="Instruction-based editing with an optional inpainting pass" -->

## Editing Models

Editing is model-specific. Some open-weight options:

- **FLUX.1 Kontext [dev]**: FLUX.1-family editing model that takes one input image and an instruction. See [Model Families](../../reference/models/model-families.md#flux-1).
- **FLUX.2**: every FLUX.2 model can edit and accept multiple references. See [FLUX.2](../../reference/models/flux-2.md#editing-and-references).
- **FLUX 3 Image Klein**: editing with up to 10 references and bounding-box regions. See [FLUX 3](../../reference/models/flux-3.md#capabilities).
- **MiniMax-H3-Image**: editing with up to 16 references at very high resolution; note its territory-restricted license. See [MiniMax-H3-Image](../../reference/models/minimax-h3-image.md).
- **Qwen-Image-Edit**: single-image editing, with multi-image versions (2509, 2511) and strong bilingual text editing. See [Qwen-Image](../../reference/models/qwen-image.md#editing-models).
- **Qwen-Image-2.1**: generation and editing in one model, with up to 10 references and annotation-based local edits. Note its non-commercial license.

Hosted services also offer conversational editing. Their behavior can be strong, but the underlying model and preprocessing are usually not disclosed.

## Writing Edit Instructions

Edit instructions work best when they name what to change and what to keep.

Vague:

```text
make it better
```

Clear:

```text
Change the sky to a clear sunset with orange and pink tones. Keep the people, their poses, and the buildings unchanged.
```

Useful habits:

- **One main change per edit.** Chain several small edits instead of one long request. Check each result before continuing.
- **Name the target.** "The red car on the left" is more reliable than "the car".
- **State what must stay.** Mention identity, pose, framing, or lighting when they matter.
- **Quote exact text.** For text edits, put the new wording in quotation marks.
- **Describe the result, not the process.** "A wooden table" works better than "use a wood texture tool on the table".

## Working With Reference Images

Multi-reference models combine several inputs, such as a person and a product, or a subject and a style image.

- Use clean, well-lit references with the subject clearly visible.
- Refer to each input explicitly in the instruction when the model supports it, for example by order ("the person from the first image") or by the naming convention the tool documents.
- Stay within the model's recommended reference count. Quality often drops before the hard limit; check the model note for the recommended number.
- Very large input images can hurt results or memory use. Many workflows scale inputs to around 1 megapixel first.

::: warning Rights And Consent
Reference editing makes it easy to place real people, brands, or artworks into new images. Make sure you have the rights and consent to use the references, and check the model's license and the platform's terms for your intended use.
:::

## Common Problems

| Symptom | Likely Fix |
| --- | --- |
| Whole image changes, not just the target | Name the target and state what to keep; try a smaller edit |
| Nothing changes | Make the instruction more specific; check the model is an editing model |
| Identity or product details drift | Use a clearer reference; avoid many chained edits on the same image |
| Image quality degrades over many edits | Restart from the original or an earlier good result |
| Colors or framing shift slightly | Expected with some models; fix locally with inpainting |

## Related Pages

- [Inpainting](./inpainting.md)
- [Image-To-Image](./image-to-image.md)
- [Conditioning](../../reference/concepts/conditioning.md)
- [Model Families](../../reference/models/model-families.md)
