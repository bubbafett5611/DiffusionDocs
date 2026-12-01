# Prompt Structure

An effective prompt gives the model useful conditioning without burying the important parts.

::: tip Quick Take
Put the subject and scene first. Add style, lighting, camera, medium, or constraints after the core idea is clear.
:::

## A Practical Structure

```text
subject, action or pose, environment, composition, lighting, medium, style details
```

Example:

```text
a blue ceramic teapot on a wooden kitchen table, morning window light, simple background, shallow depth of field
```

## What To Add Carefully

- many competing styles
- long lists of adjectives
- vague quality words
- terms copied from another model family
- prompt syntax from another UI

## Make The Main Idea Easy To Find

The model receives encoded conditioning, not a neatly parsed outline. Still, clear prompt order helps you write and debug. Put the subject and scene before decorative details.

Weak structure for a general-purpose model:

```text
masterpiece, intricate, cinematic, beautiful, dramatic, award winning, blue ceramic teapot
```

Clearer structure:

```text
a blue ceramic teapot on a wooden kitchen table, morning window light, simple background, soft ceramic glaze
```

::: info Quality Tags Are Model-Specific
Generic boosters like "masterpiece" add little to most general-purpose models. Some fine-tunes, however, were trained with specific quality or score tags, such as `score_9` in Pony Diffusion-based SDXL models or `masterpiece, best quality` in many Illustrious and NoobAI derivatives. On those models the tags do work. Check the model card.
:::

## Tags Or Natural Language?

Models differ in what kind of prompt text they were trained on:

- **Tag-trained models** learned from comma-separated image-board tags. Many SDXL anime derivatives work best with prompts like `1girl, long hair, school uniform, outdoors, cherry blossoms`. Exact tag spelling matters; the [Booru Tag Browser](../../booru-tag-browser.md) can help.
- **Natural-language models** learned from descriptive captions. FLUX.1, SD 3.5, and Krea 2 respond better to full sentences that describe relationships, lighting, and composition.
- **Mixed models** such as [Anima](../../reference/models/anima.md) accept both, often with tags first and a descriptive sentence after.

Check the model card to see which style a model expects. See [Model-Specific Behavior](./model-specific-behavior.md) for more.

## Use Specific Nouns And Relationships

Specific nouns and spatial relationships usually help more than generic quality words:

- "one glass vase on a stone windowsill" is clearer than "beautiful object"
- "three-quarter portrait, looking left" is clearer than "dynamic composition"
- "small cabin beside a frozen lake" is clearer than "epic landscape"

## Revise By Failure Type

If the subject is missing, simplify and move it earlier. If the style is wrong, reduce competing style phrases. If the composition is wrong, use clearer framing or aspect ratio. If details are wrong but the composition is good, consider inpainting instead of rewriting the whole prompt.

::: info Prompts Compete For Attention
Long prompts can work, but every extra phrase adds another direction. If a prompt becomes unreliable, shorten it and reintroduce details one at a time.
:::
