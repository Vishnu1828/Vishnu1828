# Setup

This file is for maintaining the profile. GitHub only shows `README.md` on the profile page.

## Structure

```
.
├── README.md                    profile page
├── SETUP.md                     this file
├── assets/
│   ├── dark/                    source SVGs (hand-written, except typing.svg)
│   │   ├── banner.svg           name, role, philosophy
│   │   ├── typing.svg           rotating roles (generated)
│   │   ├── network.svg          engineering network
│   │   ├── backend.svg          request path: frontend, API, cache, database
│   │   ├── ble.svg              mobile app and BLE devices
│   │   ├── game.svg             game scene and scene graph
│   │   └── footer.svg
│   └── light/                   light-theme copies (generated, do not edit)
├── scripts/
│   ├── build-assets.mjs         generates typing.svg and assets/light
│   └── update-articles.mjs      fills the Articles section from an RSS or Atom feed
└── .github/workflows/
    ├── snake.yml                contribution snake, published to the `output` branch
    └── articles.yml             daily article update, inactive until a feed is set
```

## One-time steps after pushing

1. **Allow workflows to push.** Repository Settings > Actions > General > Workflow permissions > select "Read and write permissions".
2. **Generate the snake.** Actions > "Contribution snake" > Run workflow. It creates the `output` branch with `snake-dark.svg` and `snake-light.svg`. Until this has run once, the Contribution activity image in the README is broken. After that it refreshes daily.
3. **Check the profile** at https://github.com/Vishnu1828 in both light and dark themes (Settings > Appearance).

## Connecting articles (optional)

1. Repository Settings > Secrets and variables > Actions > Variables > New repository variable.
2. Name: `ARTICLES_FEED_URL`. Value: the RSS or Atom feed URL, for example a blog's `/feed.xml` or `https://dev.to/feed/<username>`.
3. Actions > "Latest articles" > Run workflow to fill the section immediately. It then runs daily and commits only when the list changes.

Without the variable the workflow is skipped and the README keeps its placeholder line. To try it locally:

```sh
ARTICLES_FEED_URL=https://example.com/feed.xml node scripts/update-articles.mjs
```

## Editing the visuals

- **Roles in the typing line:** edit `ROLES` in `scripts/build-assets.mjs`.
- **Any other graphic:** edit the file in `assets/dark/`.
- **Then rebuild** so the typing line and light variants match:

```sh
node scripts/build-assets.mjs
```

Colours come from the GitHub dark palette. The build script maps each one to its light equivalent, so stick to the colours already in use (listed in `LIGHT` in the build script) or add a new pair there.

## How the animations work on GitHub

GitHub strips scripts and inline styles from READMEs, so every animation is a standalone SVG loaded through an image tag and animated with SMIL (`animate`, `animateMotion`, `animateTransform`). These run in current Chrome, Firefox, Safari and Edge. Each graphic is laid out so that its static state is a complete, readable diagram, which is what a renderer without SMIL support shows. No GIF fallbacks are needed.

The `<picture>` elements in the README switch between `assets/dark` and `assets/light` according to the viewer's GitHub theme.
