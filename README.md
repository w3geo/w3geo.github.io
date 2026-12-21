# w3geo website

Source of [w3geo.at](https://w3geo.at/). Content is edited with [Sveltia CMS](https://sveltiacms.app/) at `/admin/`, and [Eleventy](https://www.11ty.dev/) builds the pages. Every push to `main` is deployed to GitHub Pages.

## Structure

| Path | Content |
|---|---|
| `src/seiten/` | Pages. The file name is the URL: `foo.md` becomes `/foo.html` |
| `src/referenzen/` | Reference projects |
| `src/_data/` | Services, team, and settings (navigation, contact details, background images) |
| `src/_includes/bloecke/` | One template per content element |
| `public/` | Files that are copied as they are, including images |
| `public/admin/config.yml` | CMS configuration |

## Development

```sh
npm install
npm start
```

The site is then available at http://localhost:8080/. To try the CMS with local files, open http://localhost:8080/admin/index.html in Chrome or Edge, choose "Work with Local Repository" and select this folder. Changes are written to the files, but not committed.

## Adding a content element

1. Create a template `src/_includes/bloecke/<name>.njk`. Its fields are available as `block.<field>`.
2. Add a type with the same `<name>` to the `bloecke` field in `public/admin/config.yml`.
