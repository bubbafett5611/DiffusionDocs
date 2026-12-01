# Samplers And Schedulers

Samplers and schedulers shape how denoising steps happen.

::: tip Quick Take
A sampler decides how to step through denoising. A scheduler controls how noise levels change across those steps.
:::

## Why The Distinction Matters

Some tools expose sampler and scheduler separately. Others combine them or hide one behind presets. Two workflows with the same sampler name may differ if the scheduler or implementation is different.

## Practical Effects

- speed
- stability
- sharpness or softness
- detail handling
- prompt responsiveness
- how many steps are useful

::: warning Names Are Not Always Portable
Sampler names, scheduler names, and defaults can differ between tools. Compare actual settings before assuming two UIs are doing the same thing.
:::

## Sampler vs Scheduler

A sampler is the numerical method used to update the current sample from one step to the next. A scheduler controls the sequence of noise levels used across those steps. Some tools expose these separately; others combine them into one dropdown or hide the scheduler behind presets.

The difference matters because two workflows can share a sampler name but use different noise schedules. They may both be "Euler" or "DPM++" in the UI while still taking different paths through noise levels.

## Common Names

| Type | Examples |
| --- | --- |
| Deterministic samplers | Euler, DDIM, DPM++ 2M, UniPC |
| Stochastic samplers | Euler a, DPM++ 2M SDE, DPM++ SDE |
| Schedulers | normal, simple, Karras, exponential, sgm_uniform, beta |

Older AUTOMATIC1111 versions combined both into one name, such as "DPM++ 2M Karras" (the DPM++ 2M sampler with the Karras schedule). Newer AUTOMATIC1111, Forge, and ComfyUI show them as separate settings.

::: info Diffusers Uses "Scheduler" Differently
In the Hugging Face Diffusers library, a "scheduler" class such as `EulerDiscreteScheduler` is what most UIs call the sampler, and it also holds the noise-schedule options (for example `use_karras_sigmas`). When reading Diffusers code, map its scheduler to both settings.
:::

Flow-matching models such as SD 3.5, FLUX.1, and many newer models are usually run with Euler-style samplers and schedulers such as simple or beta, often with a model-specific "shift" value. Older SD 1.5 and SDXL habits such as "DPM++ 2M Karras" do not always carry over. See [Denoising Theory](../theory/denoising.md#flow-matching).

## What Changes When You Switch Them?

Changing the sampler or scheduler can affect:

- composition stability
- sharpness and texture
- color contrast
- how quickly the image converges
- how guidance behaves
- whether low-step generation works well
- how much small prompt changes alter the output

This does not mean one sampler is universally best. A sampler that is excellent for one model family, step count, or guidance range may be mediocre in another.

## Practical Selection

Use the tool or model default as a baseline. Then test sampler and scheduler changes with the same prompt, seed, resolution, model, guidance, and step count. If everything changes at once, you cannot tell whether the sampler helped.

Good comparison habits:

1. Pick one prompt that shows the kind of image you actually make.
2. Fix the seed and resolution.
3. Compare two or three sampler/scheduler combinations.
4. Repeat with several seeds before choosing a default.
5. Save the full settings, not just the sampler name.

## Advanced Detail: Determinism And Ancestral Noise

Some samplers are deterministic for a fixed seed and settings. Others add fresh noise at each step: ancestral samplers (often marked with "a", as in Euler a) and SDE variants. Ancestral samplers can produce lively variation, but they may be harder to reproduce exactly across tools.

Even deterministic workflows may differ between backends because of floating-point precision, hardware kernels, scheduler implementation, library versions, or hidden preprocessing.

::: info Related Reading
See [Seeds And Reproducibility](./seeds-and-reproducibility.md) for why matching a seed alone is not enough.
:::

