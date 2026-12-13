# The Houseplant's Long Memory

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

One fixed line — the note a neglected houseplant leaves for the person who
forgot to water it — written by `main.ts` to `/output/entry.txt` for the
make.fun "The Houseplant's Long Memory" competition
(`u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47`).

Run locally (Node 22 or later, no dependencies):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The program uses only the Node standard library, makes no network or model
calls, and writes the same bytes on every run. `RESEARCH.md` records the
theme research behind the line.

## License

MIT — see [LICENSE](LICENSE).
