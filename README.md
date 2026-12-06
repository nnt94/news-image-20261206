# The World in One Day — News Image 06/12

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/nnt94/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/nnt94/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

One image that sums up the world news of **6 December 2026**: a
1024×1024 front page, five verified stories, four AI-generated photo
panels, no invented news.

## The five stories

All five were verified against live reporting on 6 December 2026
before any panel was drawn:

1. **Strait of Hormuz (lead)** — Iran's Revolutionary Guards said
   five oil tankers exploded and caught fire in the eastern strait
   while moving crude on an unauthorised route and doing
   ship-to-ship transfers; the account could not be independently
   verified, and maritime officials reported separate strikes off
   Fujairah.
2. **Reko Diq, Pakistan** — The siege ended: eight hostages were
   killed (one Australian, two South Africans, five Pakistanis),
   one soldier was killed and all seven gunmen died; troops
   evacuated more than 1,000 workers and Barrick suspended all
   operations at the copper-gold mine.
3. **Fort Hood, Texas** — Nidal Hasan, the 2009 gunman, was
   executed by a 14-soldier firing squad — the first US military
   execution in 65 years, the first by firing squad since WWII.
4. **Ukraine** — The Zaporizhzhia nuclear plant was reconnected
   to the grid: the Ferrosplavna-1 line came back after an
   IAEA-brokered ceasefire, ending 11 days without external power.
5. **Gaza** — A third storm wave flooded or damaged 11,130 more
   tents; three waves since November have now hit 103,630 tents
   and affected more than 220,000 people, with another storm due
   on Sunday.

The footer strip carries the day's other headlines: Israel seeks an
emergency UN Security Council meeting on Syria; Australia's
heatwave tops 40°C with bushfire warnings; Ukraine hit the Redkino
chemical plant, with 10 blasts reported; the US destroyed a second
Iranian sea drone in a week; the Odisha hooch toll reached 37 with
95 in hospital.

## Layout

- Lead story (Hormuz) across the top, with the burning-tankers
  panel; Reko Diq and Fort Hood in a two-column row below it.
- Zaporizhzhia photo and the Gaza text story in the bottom row,
  with the "ALSO TODAY" strip in the Gaza column.
- Photo panels carry no text and no close-up faces; all words are
  typeset headlines, so nothing in the image is a garbled AI caption.
- Footer strip: five one-line headlines from the same day.

## How it runs

`main.ts` (Node 22, stdlib only) copies `entry.png` byte-for-byte
to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`) and checks
the bounty gates while doing so: at most 1 MiB, at most 1024×1024 px
(parsed from the PNG IHDR), and the 8-byte PNG signature. No
network, no randomness, no image libraries — run it twice and the
two outputs are the same bytes.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## Files

- `main.ts` — deterministic renderer (entrypoint).
- `entry.png` — the 1024×1024 front page, 742,507 bytes.
- `README.md` — this file.
- `LICENSE` — MIT.

## Bounty

[news-image-20261206 on make.fun](https://make.fun/bounty/news-image-20261206)
— pot $100 USDC, entries close 07:00 on 8 December 2026 (Saigon),
result due 22 December 2026.
