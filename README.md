# WorkXP Europe

Responsive English homepage prototype built with HTML, CSS and JavaScript. Includes the supplied WorkXP logo and photography, locally hosted Nunito Sans, mobile navigation, content dialogs and a demonstration newsletter form.

## Client versions

- `/` or `/index.html`: main version, using the exact text supplied in the desktop wireframe. Intentional source wording and punctuation are preserved.
- `/index2.html`: preserved alternative with the earlier editorial copy and its original dialog content.

Both versions share the original stylesheet, photographs and branding. The main version preserves the wireframe headings and body copy, with the requested section labels and interface refinements in `stats.css` and `refinements.css`: aligned statistics, responsive left alignment, News and Case Studies carousels, a newsletter envelope and the corrected footer. Index2 keeps its original layout and wording. The Matrix Internet credit is retained in both versions.

The reference copy is in `content/wireframe-copy.json`; the supplied `Home_Desktop.jpg` screenshot takes precedence over the earlier Figma export where they differ. Source documents and screenshots are not included in the repository.

## Run locally

Requires Node.js 20 or newer. There are no dependencies to install and no build step.

```sh
npm run dev
```

Open http://127.0.0.1:4173/. To use another port:

```sh
npm run dev -- 4174
```

Alternatively, open `index.html` directly or serve the repository root with another static web server.

## Check the project

```sh
npm run check
```

Checks local asset references, HTML anchor targets and IDs, duplicate photos, the agency credit and JavaScript syntax. Also checks the main headings and body copy against the wireframe and verifies that the alternative, shared stylesheet and supplied photographs were preserved. Requested labels, controls and footer additions are allowed.

## Project structure

```text
index.html         Main homepage: wireframe copy
index2.html        Preserved alternative copy
styles.css         Responsive styles
stats.css          Main-version statistics layout
refinements.css    Main-version carousels, newsletter and footer
app.js             Main-version interactions and dialog copy
app2.js            Preserved alternative interactions
assets/            Logo, photographs, font and font license
content/
  wireframe-copy.json       Reference text supplied in the wireframe
  version-baselines.json   Preservation checks for the alternative and CSS
scripts/
  serve.mjs          Local preview server
  check.mjs          Project checks
  check-copy.mjs     Wireframe copy and version-preservation checks
package.json
.gitignore
README.md
```

Upload this structure to the root of a GitHub repository. The website files live in the repository root; static hosting (e.g. Netlify) needs no build command and no publish directory. Repository creation, pushing and publishing are separate steps.

The local `.gitignore` excludes research, Figma browser profiles, export-only HTML, generated ZIP files and local settings. The prepared GitHub ZIP includes only the website and the files listed above. It does not include Git history or source documents.

## Prototype behaviour

- The newsletter demonstrates validation and confirmation. It does not save or transmit email addresses.
- Main-version statistics and placeholder stories reproduce the wireframe. The alternative retains the previous wording, including its programme-target labels.
- The Portal and Playbook are future resources; their dialogs explain their status.
- The homepage uses no backend, analytics, tracking scripts or cookies.
- News and Case Studies have looping, keyboard- and touch-operable carousels. The footer's LinkedIn mark has no destination, as requested.
- Images are illustrative supplied assets; they do not establish that pictured people participated in WorkXP.
- Final contact details, article copy and policy content remain to be supplied before launch.

## Branding and assets

Nunito Sans, navy `#07407B`, orange `#F2571F`, a gradient through `#EC6A3A` to `#FF895F`, pale blue `#EDF5FC` and restrained teal `#167D8D`. Primary buttons use a darker orange for readable white labels.

The final primary logo is the supplied `WorkXP Logo_Primary.svg`, copied unchanged to `assets/workxp-logo.svg`. Both homepage versions use it. The hero mark and favicon reuse the symbol paths and gradients from this final artwork.

Nunito Sans license: `assets/nunito-sans-OFL.txt`. The main-version statistics use rounded outline icons in navy, orange and teal badges. The handshake and monitor are from Lucide (`assets/lucide-LICENSE.txt`); the globe reuses the site's existing SVG icon.

The unmodified LinkedIn [in] mark in `assets/linkedin-in.png` comes from LinkedIn's [official brand download](https://brand.linkedin.com/downloads) (`LI-In-Bug.png`). It keeps its original colors and aspect ratio. LinkedIn logo © LinkedIn Corporation.

The footer links to [Matrix Internet](https://www.matrixinternet.ie/) with the credit “Designed & Developed by Matrix Internet”.
