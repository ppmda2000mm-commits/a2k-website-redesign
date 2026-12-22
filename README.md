# A2000 Holdings website

A React 19 and Vite application styled with Tailwind CSS 4. The site retains its existing URLs, original A2000 imagery and content.

## Development

Install dependencies with `npm install`, then run `npm run dev`. Vite prints the local address.

- `npm run build` creates the production site in `dist`.
- `npm run preview` serves the production build locally.
- `npm run lint` runs Oxlint.
- `npm test` runs the Node.js unit tests.

Deploy the contents of `dist` to a static host configured to serve `index.html` for application paths. Internal links use the existing full-page navigation and URL paths.

## Source structure

- `src/App.jsx` selects the page for the current path and applies the shared layout.
- `src/pages/` contains individual page components.
- `src/components/` contains layout, shared UI, homepage sections, country presentation and the partnership form.
- `src/data/` contains route metadata, navigation, country and product information.
- `src/hooks/` contains page metadata and Gmail form handling.
- `src/styles/` holds specialized layout, homepage, map and page effects. Tailwind utilities handle ordinary component styling, with theme tokens in `src/index.css`.
- `public/images/` contains the original site imagery.

Contact and partnership submissions open a prefilled Gmail web compose tab addressed to the configured office email. Visitors review and send the message themselves. A manual link remains available if the tab is blocked. The site has no email backend.

See `REFACTORING.md` for the migration and verification checklist.
