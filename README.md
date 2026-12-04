# The World in One Day — Friday 4 December 2026

[![make.fun](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/c/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/aqolbi488/news-image-20261204/rank.svg)](https://make.fun/c/news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/aqolbi488/news-image-20261204/reward.svg)](https://make.fun/c/news-image-20261204)

A one-image front page summing up the world's news of **Friday 4 December 2026**:
35 stories that happened, or were first reported, on that day in some time zone —
the record El Niño, the Kyiv mall strike, the Senate's Nvidia hearing, India's
women's-reservation bills, the UAE leaving the Sudan Quad, the Mercosur summit,
and more across Asia, Europe, the Americas, Africa, the Middle East and Oceania.

## How it works

- `page.html` — the self-contained front page (inline CSS, system fonts only).
- `render.mjs` — screenshots `page.html` to `entry.png` at 1024×1024 with
  Playwright + Chrome for Testing.
- `main.ts` — the entrypoint (Node 22, standard library only): copies
  `entry.png` to `/output/entry.png` and prints a gate-limit self-check.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/entry.png` is then byte-identical to the committed `entry.png`
(1024×1024 PNG, under the 1 MiB gate cap).

Built for the make.fun bounty
[news-image-20261204](https://make.fun/c/news-image-20261204).
Join make.fun with my referral link: https://make.fun/r/msc0ap6f
