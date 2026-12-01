# Text Encoders

Text encoders convert prompt text into conditioning that the diffusion model can use.

::: tip Quick Take
The text encoder is one reason prompt behavior differs between model families.
:::

## Why Text Encoders Matter

Text encoders affect:

- tokenization
- prompt length handling
- trigger words
- embeddings
- how concepts are represented
- compatibility with adapters

::: info Prompting Is Not Just Words
The same visible prompt can become different conditioning when processed by different tokenizers or text encoders.
:::

## Encoders By Model Family

| Family | Text Encoder(s) |
| --- | --- |
| SD 1.5 | CLIP ViT-L/14 |
| SDXL | CLIP ViT-L + OpenCLIP ViT-bigG |
| SD 3.5 | CLIP-L, CLIP-G, T5-XXL |
| FLUX.1 | CLIP-L, T5-XXL |
| FLUX.2 [dev] | Mistral Small 3.2 24B |
| FLUX.2 [klein] | Qwen3 4B or 8B |
| FLUX 3 Image Klein | Qwen3-VL-4B-Instruct |
| Qwen-Image | Qwen2.5-VL-7B |
| Z-Image | Qwen3-4B |
| Anima | Qwen3 0.6B |
| Lumina-Image 2.0 | Gemma-2-2B |
| MOSS-Image | Qwen3.5-9B |
| Ideogram 4 | Qwen3-VL-8B-Instruct |
| Krea 2 | Qwen3-VL-4B-Instruct |

CLIP encoders were trained to match images with short captions and have a 77-token context window. Larger language-model encoders such as T5-XXL and Qwen handle longer, more grammatical descriptions, which is one reason newer models follow detailed natural-language prompts better. See [Model Families](../models/model-families.md) for more detail.

## Tokenization

Before a prompt becomes conditioning, it is split into tokens. Tokens are not always whole words. A rare word, name, typo, or invented term may split into pieces that the model does not associate with the intended concept.

This is one reason prompt behavior can feel inconsistent. A short familiar phrase may encode cleanly, while a very specific phrase may become a weaker or stranger signal.

## Embeddings And Prompt Syntax

Textual inversion embeddings and similar learned tokens are tied to a text encoder. If the workflow uses a different encoder, the embedding may fail, be ignored, or represent something unintended.

Prompt syntax also sits partly outside the text encoder. Parentheses, weights, emphasis syntax, and prompt chunking are often implemented by the UI or backend before text reaches the encoder. Copying syntax between tools is risky unless they share the same parser behavior.

For example, AUTOMATIC1111-style UIs split long prompts into 75-token chunks for CLIP models and provide a `BREAK` keyword to start a new chunk. That is UI behavior, not a property of CLIP itself.

## Multiple Encoders

Some model families use more than one text encoder. This can improve expressiveness, but it also makes compatibility more complex. A model may expect specific encoder outputs, token limits, pooled embeddings, or conditioning formats.

Advanced pipelines may expose encoder choices, clip-skip settings, pooled conditioning, or prompt fields that feed different encoders. Hosted tools often hide these details.

"Clip skip" uses an earlier CLIP layer's output instead of the last one. Clip skip 2 (the penultimate layer) is a common convention for some SD 1.5 anime checkpoints, because they were trained that way. It has no meaning for models whose encoders are not CLIP.

## Practical Consequences

- Expect LoRAs, embeddings, and trigger words to depend on the text encoder they were trained with.
- Use model-specific prompting notes when available.
- Avoid assuming negative prompts or weighting syntax are universal.
- Check whether an embedding was trained for your model family.
- Keep prompts concise when a tool has strict token limits.
- If a prompt is ignored, test simpler wording before changing the model.

::: warning Text Is Encoded, Not Understood Like A Person
The encoder maps text to learned representations. It can capture useful relationships, but it does not guarantee literal instruction following, exact counting, or reliable handling of every rare phrase.
:::

