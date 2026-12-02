# CoverSure UI sounds: licence log

All 18 files are from **uisfx 0.4.0** (https://uisfx.com, npm `uisfx`, repo https://github.com/romainsimon/uisfx).
Audio licence: **CC0-1.0** (public domain dedication). Commercial use is allowed. No credit is required.
Legal code: https://creativecommons.org/publicdomain/zero/1.0/legalcode

The files are copied unchanged from `uisfx/sounds/<pack>/<cue>.mp3` and renamed to the CoverSure cue name.
They are made in code by uisfx's synthesis recipes, not recorded. Peak level is about -8 dBFS on every file;
the player sets each cue's level (volume column) under a master of 0.5.

| CoverSure file | uisfx source | Length | Volume | Moment | Licence |
|---|---|---|---|---|---|
| press.mp3 | soft/press.mp3 | 267 ms | 0.20 | Primary button commits an action | CC0-1.0 |
| select.mp3 | minimal/select.mp3 | 242 ms | 0.20 | Option picked (chips, tiles, cards, radio) | CC0-1.0 |
| toggle-on.mp3 | minimal/toggle-on.mp3 | 258 ms | 0.20 | Switch on | CC0-1.0 |
| toggle-off.mp3 | minimal/toggle-off.mp3 | 250 ms | 0.18 | Switch off | CC0-1.0 |
| open.mp3 | soft/open.mp3 | 488 ms | 0.18 | Sheet / popover opens | CC0-1.0 |
| close.mp3 | soft/close.mp3 | 470 ms | 0.17 | Sheet / popover closes | CC0-1.0 |
| swipe.mp3 | minimal/swipe.mp3 | 320 ms | 0.14 | Policy card swiped | CC0-1.0 |
| progress-step.mp3 | soft/progress-step.mp3 | 336 ms | 0.12 | Journey step advances | CC0-1.0 |
| copy.mp3 | minimal/copy.mp3 | 258 ms | 0.15 | Copied | CC0-1.0 |
| send.mp3 | soft/send.mp3 | 542 ms | 0.20 | Shared / sent | CC0-1.0 |
| delete.mp3 | minimal/delete.mp3 | 396 ms | 0.22 | Removed | CC0-1.0 |
| notification.mp3 | soft/notification.mp3 | 714 ms | 0.20 | Non-urgent info | CC0-1.0 |
| success.mp3 | soft/success.mp3 | 901 ms | 0.23 | Task succeeded | CC0-1.0 |
| warning.mp3 | soft/warning.mp3 | 822 ms | 0.22 | Needs review | CC0-1.0 |
| error.mp3 | soft/error.mp3 | 758 ms | 0.22 | Task failed | CC0-1.0 |
| complete.mp3 | soft/complete.mp3 | 977 ms | 0.24 | Multi-step flow finished | CC0-1.0 |
| purchase.mp3 | glass/purchase.mp3 | 960 ms | 0.22 | Payment success, policy bought, renewal | CC0-1.0 |
| loading.mp3 | minimal/loading.mp3 | 1200 ms loop | 0.10 | Wait over 2 s | CC0-1.0 |

## Why these packs

- **soft** (warm, reassuring) is the CoverSure default: journeys, sheets, feedback and flow endings.
- **minimal** (dry, almost invisible) for small, repeated actions: selecting, toggles, copy, swipe, delete, the loading loop.
- **glass** (bright, premium) only for the money moment: payment success / policy bought / renewal done.

A product flow can swap a cue for another pack or a one-off hero sound (ElevenLabs, Soundsnap) when it needs to.
Add every new file to this table with its source URL and licence before it ships.
