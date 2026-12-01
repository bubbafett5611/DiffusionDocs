# Classifier-Free Guidance

Classifier-free guidance, often shown as CFG or guidance scale, controls how strongly some diffusion workflows follow conditioning.

::: tip Quick Take
Low guidance may ignore the prompt. Very high guidance can create harsh, distorted, or overemphasized results.
:::

## Practical Meaning

Guidance changes the balance between model prior and conditioning pressure. It is not a universal quality knob.

## Common Symptoms

| Guidance | Possible Result |
| --- | --- |
| Too low | prompt weakly followed |
| Moderate | balanced prompt adherence |
| Too high | artifacts, harsh contrast, overcooked detail |

::: warning Model-Dependent
Useful guidance ranges vary by model family, sampler, scheduler, and tool. Do not copy a value across workflows without testing.
:::

## How Guidance Works Conceptually

In classifier-free guidance, the workflow compares two predictions: one that uses the conditioning and one that is less conditioned or unconditioned. The guidance scale controls how strongly the sampler pushes toward the difference between those predictions.

In simplified terms:

- low guidance lets the model prior have more freedom
- moderate guidance pushes toward the prompt while preserving naturalness
- high guidance can over-amplify prompt features and artifacts

This is why guidance can make a prompt feel stronger but also make images harsh, brittle, oversaturated, repetitive, or distorted.

## Negative Conditioning

Each guided step runs the model twice: once with your prompt (the conditional prediction) and once with an empty prompt or the negative prompt (the unconditional prediction). The sampler then follows:

```text
guided = uncond + scale × (cond − uncond)
```

A negative prompt replaces the empty prompt in that second pass, so a higher scale pushes away from it harder. Negative prompts do not erase concepts like a photo editor; they shift the denoising direction away from patterns associated with the negative conditioning.

Two practical consequences:

- **CFG roughly doubles per-step compute**, because the model runs twice.
- **At a scale of 1, the formula reduces to the conditional prediction alone.** Many tools then skip the second pass, and the negative prompt has no effect.

::: info Distilled Guidance Is Different
Guidance-distilled models such as FLUX.1 [dev] take a "guidance" value as a model input instead of running two passes. They are normally used with CFG at 1, so that value is not classic CFG and negative prompts do nothing unless a workflow deliberately adds true CFG back.
:::

Newer model families and hosted systems may not use negative prompts in the same way, or may hide the mechanism entirely. Always treat negative prompt behavior as workflow-specific.

## Interaction With Samplers And Steps

Guidance interacts with the sampler, scheduler, step count, model family, and prompt. Overcooked, oversaturated details come mainly from a guidance scale that is too high for the model. A low-step distilled model may expect very different guidance behavior from an older model.

Practical test:

1. Pick a fixed seed and prompt.
2. Try a small guidance range around the tool default.
3. Watch for prompt adherence, artifacts, color harshness, and repeated details.
4. Change guidance only after the model and sampler baseline are reasonable.

::: info Guidance Is Pressure
Think of guidance as pressure toward conditioning, not intelligence. More pressure can help when the model is drifting, but too much pressure can damage the image.
:::

