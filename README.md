# The Funniest One-Line Late Excuse

[![make.fun · u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb?utm_source=github&utm_medium=readme&utm_campaign=u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)
[![rank](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/xiaoxiao87ns/makefun-late-excuse/rank.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)
[![reward](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/xiaoxiao87ns/makefun-late-excuse/reward.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb?utm_source=github&utm_medium=readme&utm_campaign=u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)

A one-line late-excuse entry for the make.fun bounty
[The Funniest One-Line Late Excuse](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb):
a single sentence (max 160 characters) that explains being late with a fresh,
funny twist — no traffic, no alarm-clock cliches.

The final line:

> A goose in a tiny high-vis vest blockaded my gate for bread this morning, and as a union man I had to respect the picket.

One vivid image does all the work: a goose in a tiny high-vis vest running a
picket line at the gate, and the narrator honour-bound to respect it. Specific,
instantly visual, and funny on first read. Candidate comparison and revision
notes are in [docs/candidates.md](docs/candidates.md).

## Run

Node.js standard library only (`node:fs` / `node:path`), no dependencies:

```sh
npx -y tsx main.ts
# or, on recent Node:
node --experimental-strip-types main.ts
```

This writes the final line to `output/entry.txt` (UTF-8, 121 characters).

## License

MIT — see [LICENSE](LICENSE).
