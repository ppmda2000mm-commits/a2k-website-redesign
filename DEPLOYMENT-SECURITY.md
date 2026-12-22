# Production deployment

Build with `npm ci` and `npm run build`, then publish `dist/`. No hosting provider is configured in this repository.

## Static hosting

For Netlify or Cloudflare Pages, copy `deploy/static-host/_headers` into the published directory after building, or configure equivalent rules in the hosting dashboard. On Netlify, also copy `deploy/static-host/_redirects` for the SPA rewrite. On Cloudflare Pages, omit that rewrite and use the default SPA fallback with no top-level `404.html`. Cloudflare Pages can serve a custom 404 under each asset directory for missing assets.

Other hosts need equivalent HTTP response headers and an SPA fallback to `index.html` for application paths. Serve existing assets normally and return 404 for missing assets. A static SPA fallback usually returns HTTP 200 for unknown page routes, even though the app displays its Not Found page. Configure server-side route matching if true HTTP 404 responses are required.

Hosting references include [Cloudflare Pages headers](https://developers.cloudflare.com/pages/configuration/headers/), [Cloudflare Pages routing](https://developers.cloudflare.com/pages/configuration/serving-pages/) and [Netlify rewrites](https://docs.netlify.com/manage/routing/redirects/rewrites-proxies/).

The example policy allows the Google Fonts stylesheet and font files, the two existing YouTube embed origins, and local assets. Inline styles are allowed for the interactive map's transform. Gmail opens as a top-level external tab and does not require a frame or connection exception. Review the policy when integrations change. The frame restriction prevents other sites from embedding A2000. If embedding is required, adjust it deliberately.

Enforce HTTPS and redirect HTTP at the host. Once HTTPS is confirmed for the domain, enable HSTS with an appropriate max-age through the host. Enable includeSubDomains only after confirming every subdomain supports HTTPS. Verify headers on both the root and nested routes after deployment.

## Operational checks

- Confirm direct visits and refreshes of nested routes work, including unknown routes and missing assets.
- Confirm fonts, videos, Gmail compose and the locally rendered regional map work under the deployed policy. YouTube and Google Fonts depend on third-party availability and visitors' network policies.
- Do not place secrets in client code or `VITE_` variables. Vite exposes these variables to the browser. Keep private environment files outside the published directory and out of Git.
- The forms open Gmail for visitor review. They do not send mail or provide server-side spam protection. Any future backend needs its own validation, abuse controls and privacy review.
- Review access logs and dependency advisories regularly. The build does not enable source maps by default. Avoid publishing source maps or private files unintentionally.
