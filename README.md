# WorkXP Europe

Responsive English homepage prototype built with HTML, CSS and JavaScript. Includes the supplied WorkXP logo and photography, locally hosted Nunito Sans, mobile navigation, content dialogs and a demonstration newsletter form.

## Client versions

- `/` or `/index.html`: main version, using the exact text supplied in the desktop wireframe. Intentional source wording and punctuation are preserved.
- `/index2.html`: preserved alternative with the earlier editorial copy and its original dialog content.

Both versions share the original stylesheet, photographs and branding. The main version uses wireframe copy and a dedicated `stats.css` adjustment: three equal statistics columns on larger screens, balanced value/label rows on mobile, and no empty introductory column. Index2 keeps its original layout. Other section structures and style classes remain unchanged; line wrapping and content height naturally depend on text length. Additional text slots reuse wireframe wording. The Matrix Internet credit is retained in both versions.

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

Alternatively, open `dist/index.html` directly or serve `dist/` with another static web server.

## Check the project

```sh
npm run check
```

Checks local asset references, HTML anchor targets and IDs, duplicate photos, the agency credit and JavaScript syntax. Also checks the main version against the wireframe text and verifies that the alternative, stylesheet, photographs, structural tags and CSS classes were preserved. These checks do not replace browser testing.

## Project structure

```text
dist/
  index.html         Main homepage: wireframe copy
  index2.html        Preserved alternative copy
  styles.css         Responsive styles
  stats.css          Main-version statistics layout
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

Upload this structure to the root of a GitHub repository. The website files live in `dist/`; configure any static hosting service to use that folder without a build command. Repository creation, pushing and publishing are separate steps.

The local `.gitignore` excludes research, Figma browser profiles, export-only HTML, generated ZIP files and local settings. The prepared GitHub ZIP includes only the website and the files listed above. It does not include Git history or source documents.

## Prototype behaviour

- The newsletter demonstrates validation and confirmation. It does not save or transmit email addresses.
- Main-version statistics and placeholder stories reproduce the wireframe. The alternative retains the previous wording, including its programme-target labels.
- The Portal and Playbook are future resources; their dialogs explain their status.
- The homepage uses no backend, analytics, tracking scripts or cookies.
- Images are illustrative supplied assets; they do not establish that pictured people participated in WorkXP.
- Final contact details, article copy and policy content remain to be supplied before launch.

## Branding and assets

Nunito Sans, navy `#07407B`, orange `#F2571F`, a gradient through `#EC6A3A` to `#FF895F`, pale blue `#EDF5FC` and restrained teal `#167D8D`. Primary buttons use a darker orange for readable white labels.

Nunito Sans license: `dist/assets/nunito-sans-OFL.txt`.

The footer links to [Matrix Internet](https://www.matrixinternet.ie/) with the credit “Designed & Developed by Matrix Internet”.
