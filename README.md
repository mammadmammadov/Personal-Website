# Mammad Mammadov · AI Software Engineer

[View the live website](https://mammadmammadov.github.io/)

**The portfolio has moved.** Publish future changes from [mammadmammadov/mammadmammadov.github.io](https://github.com/mammadmammadov/mammadmammadov.github.io). This repository keeps older links working. It forwards visitors to the main site and preserves section links and query strings. The instructions below describe this earlier version.

A personal site about building and evaluating AI software, robot learning and data. The cover connects three universities on a globe. The project gallery and toolkit are interactive. The site uses native HTML, CSS, JavaScript modules, Canvas and SVG.

## Run locally

Install [Node.js](https://nodejs.org/) 22.12 or later with npm. Node 24 is used in CI. From the folder containing `package.json`, run

```sh
npm run dev
```

Open [the development server](http://127.0.0.1:5173/). Save changes and refresh the browser. No npm package installation, environment variables, credentials, API keys, database or backend are required. Use HTTP because browsers restrict modules opened directly from disk. Press Ctrl+C to stop the server.

## Test and build

```sh
npm test
npm run build
npm run preview
```

Open [the production preview](http://127.0.0.1:4174/Personal_Website/). It deliberately uses a repository subpath. Set the `PORT` environment variable to change either server's port.

- Tests cover local references, university destinations, globe assets, course filtering, required project fields, skill search, unique artwork and links from tools to case studies.
- The build replaces the generated `dist/` directory. Keep source files outside it. Only `index.html`, `style.css`, `js/` and `assets/` are copied.
- The site uses document-relative paths, native fragment links and no client-side router. It works at a domain root or under a repository name without changing a base URL.
- Run the test and build commands after changes. On the preview, check university selection, the linked education entries, menu navigation, project dialogs and Escape, skill groups and contact links. Check a phone width, a desktop width, the keyboard and reduced motion.

## Browse courses

Open **Journey → Education** and select a university’s **Browse courses** button. Each coloured mark represents one course and matches a subject filter. Combine a subject with search or select an academic year for ADA. **Reset filters** restores the full list. Escape closes the dialog. Selecting a university on the globe takes you to its entry in Education.

## Explore the Toolkit

Choose an area, then a tool to see its illustration and a short example. A project title with a plus sign opens a case study where one is available. Each tool has its own image even when several tools link to the same project.

- Search matches areas, tools and aliases such as “Excel” and “soft actor critic”. Enter moves to the matching tool. Escape or the clear button restores the previous selection.
- On larger screens, use Tab, Up and Down, Home or End to navigate. Right moves from an area to its tools and Left returns to the area. Press Escape to close a case study.
- On a phone or tablet, use the area selector or the previous and next buttons. The active tool and its example stay visible with reduced motion.

## Deploy with GitHub Pages

This repository serves [the original address](https://mammadmammadov.github.io/Personal-Website/) from the root of `main`. The site uses relative paths and runs without a server-side build. The local preview intentionally uses a slightly different repository name to check that paths are portable.

The [workflow](.github/workflows/pages.yml) tests and builds on pushes to `main` and on manual runs. It reads the Pages source so only one publisher runs.

- **Deploy from a branch** is the current setup. GitHub Pages publishes the root of `main` automatically. The separate artifact upload and deploy steps are skipped. Check the GitHub Pages deployment in Actions for the live status.
- **GitHub Actions** is also supported. To use the built site exclusively, select that source in **Settings → Pages → Build and deployment**. Run **Actions → Publish personal website → Run workflow** on `main`. After the tests pass, the workflow uploads only `dist/` and deploys it using GitHub’s built-in token.

To host a copy, push the source including `.github/` to your repository, enable one of the two Pages sources and update the live links in this README. If your default branch differs, update the workflow trigger. No API keys or paid services are needed. See [GitHub’s custom Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Update the site

| Change | Edit |
| --- | --- |
| Name, introduction, navigation, experience dates, degrees, awards, service, email and profiles | `index.html`. Keep the service dates in the Journey summary and Experience entry in sync. Update both the text and destination of the email link. The copy control reads the visible address. |
| Course lists | Edit `coursework` in `js/courses.js`. Each entry has a subject key, course title and optional term such as `Fall 2024`. Keep exchange courses under the host institution only. The subject labels are editorial groupings for navigation. Counts and academic years update automatically. |
| Course browser | The degree entries in `index.html` have IDs matching the keys in `coursework`. The controls, results and filters are in `js/course-browser.js`. Keep academic records, marks and personal identifiers out of the repository. |
| Case studies | `projects` in `js/content.js`. Each object supplies title, discipline, diagram key, question, method, result and tools. Use an existing public repository name in `repo` or omit it to hide the source button. |
| Skills | Edit `families` in `js/content.js`. Each area has a name, icon and list of tools. Give each tool a name, a note and a unique `art` key. Add optional search aliases in `keywords`. Only set `project` to the matching case study’s key (its `art` value) when the connection is documented. |
| Toolkit interactions | `js/toolkit.js` controls the icons, search, keyboard shortcuts, mobile controls and SVG paths. |
| Illustrations | `js/diagrams.js`. Use an existing drawing key or add a new illustration in `js/tool-art.js` within the 720 × 330 drawing area. The charts illustrate concepts and do not report measured data. Check the result on both desktop and mobile. |
| Universities | Edit the buttons, map lines, markers and matching education IDs together in `index.html`. The button order matches the SVG pins. Use `data-city`, `data-study` and `data-degree` to control captions and links. Position labels in `style.css`. |
| Motion, globe selection and education links | `js/sky.js`. Motion stops offscreen, can be paused and defaults to off when reduced motion is requested. |
| Layout, colour, typography and responsive rules | `style.css`. Shared colours and sizing are in `:root`. |
| Navigation, project dialogs and clipboard | `js/main.js` |

After editing, rerun the checks, review and commit the changes, and push to the publishing branch. To roll back a published change, revert that commit in Git and push the revert. The original CV, private notes, credentials and confidential project files should remain outside the public repository. A public repository makes tracked files visible even if excluded from the Pages artifact.

## Optional artwork regeneration

The two WebP files already ship with the site. Only to change the geography or rendering, run

```sh
npm install --no-save --package-lock=false sharp@0.35.6 d3-geo@3.1.2 topojson-client@3.1.0 world-atlas@2.0.2
npm run art
```

The renderer prints the projected city positions as percentages. Multiply by ten for the SVG coordinates on its 1000 × 1000 viewBox. Move the pins and leaders if you change the camera. City markers indicate the cities of study, not exact campus locations. The surrounding lights and orbital tracks are artistic. Commit both regenerated WebP files before deployment.

Geography comes from [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) via [world-atlas](https://github.com/topojson/world-atlas). The distribution license is in `assets/figures/`. Geist and IBM Plex Mono are served locally with their SIL Open Font Licenses in `assets/fonts/`. The site makes no third-party requests on page load and uses no analytics or cookies.
