# Seeds And Reproducibility

A seed initializes the random noise used for generation.

::: tip Quick Take
Seeds help reproduce or vary outputs, but exact reproducibility depends on the full workflow, not the seed alone.
:::

## What A Seed Controls

The seed usually controls a pseudorandom number generator that creates the starting noise. With the same model and settings, reusing a seed can produce a similar or identical image. The same seed only produces the same initial noise when the generator, tensor shape, precision, and backend behavior match.

Where the noise is generated matters too. Some tools generate noise on the CPU and others on the GPU, and the two produce different noise from the same seed. AUTOMATIC1111-style UIs expose this as an "RNG source" setting. This is a common reason the same seed gives a different image in a different tool.

The seed does not store the model, prompt, sampler, scheduler, VAE, LoRAs, or tool settings. It is one ingredient in a recipe, not the recipe itself.

## Practical Reproducibility Checklist

To reproduce an image, save:

- prompt and negative prompt, if used
- seed and whether the seed was fixed or randomized
- model checkpoint and version/hash when available
- VAE and text encoder choices when exposed
- LoRAs, embeddings, adapters, and weights
- sampler, scheduler, step count, and guidance value
- resolution, batch settings, and image-to-image strength
- tool name, version, backend, extensions, and workflow file

PNG metadata, ComfyUI workflows, or UI history panels can help, but do not assume every hosted or local tool preserves the full recipe.

::: warning Save Metadata
If you want reproducibility, save the whole workflow, not only the prompt and seed.
:::

## Why Images Still Differ

Two tools can use the same seed and prompt but still produce different images because they may tokenize text differently, use a different scheduler implementation, apply different prompt weighting rules, load a different VAE, or use different precision settings. Even small differences early in denoising can grow into visibly different compositions.

::: warning Public Examples Are Often Incomplete
Images shared online may omit important settings. Treat seed recreation as approximate unless the model, workflow, backend, and all generation settings are included.
:::

