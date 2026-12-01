---
title: Booru Tag Browser
description: Search and filter Danbooru and e621 tag lists with post counts and aliases, useful when prompting tag-trained anime and furry diffusion models.
aside: false
pageClass: booru-tag-browser-page
editLink: false
lastUpdated: false
---

# Booru Tag Browser

Look up Danbooru and e621 tags for prompting tag-trained anime and illustration models. Tag links open Danbooru and e621, which host explicit content.

::: details About booru tags and this data
Booru tags are the standardized labels used on image boards, such as `1girl`, `long hair`, or `outdoors`. Many anime models were trained on images captioned with these tags, including SDXL derivatives like Pony Diffusion, Illustrious-XL, and NoobAI-XL, [Neta Lumina](./reference/models/lumina-image-2.md), and [Anima](./reference/models/anima.md). Natural-language models such as FLUX.1 gain little from tag lists. See [Prompt Structure](./guides/prompting/prompt-structure.md#tags-or-natural-language).

Tag data comes from pinned April 2026 snapshots of the [dbr-e621-lists-archive](https://github.com/DraconicDragon/dbr-e621-lists-archive) project, so very new tags and counts may be missing.
:::

<ClientOnly>
  <BooruTagBrowser />
</ClientOnly>
