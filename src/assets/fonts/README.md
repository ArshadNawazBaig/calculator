# Bundled site fonts

Finflo serves Manrope with `next/font/local` so
development and production builds do not need access to Google Fonts.

The WOFF2 files were converted losslessly from the full variable TTFs in the
official [Google Fonts repository](https://github.com/google/fonts). The Manrope SIL Open Font License and copyright notice are included beside the font.

| File | Upstream source | TTF SHA-256 |
| --- | --- | --- |
| `manrope-variable.woff2` | [Manrope](https://raw.githubusercontent.com/google/fonts/main/ofl/manrope/Manrope%5Bwght%5D.ttf) | `3ae11c49db0455a3cc33e37d380f20fdb8c7f8b41dc07625c177e3d87a9d6ae6` |

Conversion on 2026-11-10 used FontTools' WOFF2 writer in a temporary Python
environment; no project or runtime dependency is required. The converted files
were reopened and checked against the source for identical Unicode coverage and
axis ranges. Keep the bundled files and their licenses in version control.

The preloaded `manrope-latin.woff2` contains the common Latin characters, punctuation
and mathematical symbols from Manrope. The original file supplies the extended
characters on demand. Both files use the existing Manrope license and weight axis.
To reproduce the subset with FontTools and Brotli, run the following from this directory.

```sh
pyftsubset manrope-variable.woff2 --unicodes='U+0000-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+1E9E,U+2000-22FF,U+25CA,U+FB01-FB02' --layout-features='*' --name-IDs='*' --name-legacy --name-languages='*' --flavor=woff2 --output-file=manrope-latin.woff2
```
