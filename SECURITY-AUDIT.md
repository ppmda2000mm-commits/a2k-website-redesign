# A2000 security and reliability audit

## Initial findings

The initial review covered the application, static data, styles, assets, configuration, dependency tree and available Git metadata. This is a static React application with no application server.

| Severity | Finding | Planned action |
| --- | --- | --- |
| Critical | None identified in the reviewed source. | None. |
| High | None identified in the reviewed source or npm audit. | None. |
| Medium | Forms accept whitespace-only required text and have no length or compose URL limit. | Validate required text and bound input and URL length. |
| Medium | Unexpected rendering errors and unavailable images can degrade pages. | Add a reusable error boundary and image fallback. Isolate the regional map. |
| Medium | Hosting security headers and SPA fallback are not configured in the project. | Document deployment requirements and a compatible header policy. |
| Low | Compose helper accepts arbitrary destinations; new-tab links use inconsistent explicit protections. | Restrict compose destinations and standardize link protections. |
| Low | Image failure in the slideshow can leave an empty visual. | Keep controls usable and provide a visual fallback. |

The npm registry audit returned zero known advisories across 102 dependencies, including development and optional packages. This does not establish that the application is free of vulnerabilities.

## Security findings and corrections

- **Medium — Form input reliability.** `src/pages/Contact.jsx`, `src/components/partnership/ApplicationForm.jsx`, `src/hooks/useGmailForm.js` and `src/emailComposition.js` now enforce reasonable text limits, reject whitespace-only required fields, trim outer whitespace and cap the encoded compose URL at 8,000 characters. Existing required fields, options and native email validation remain. An accessible message asks visitors to shorten oversized inquiries. A short repeat-click guard limits accidental duplicate tabs.
- **Medium — Rendering and asset failures.** `src/components/common/ErrorBoundary.jsx` catches descendant rendering failures and provides a safe recovery interface. The app, page content, slideshow and regional map have boundaries. `src/components/common/SafeImage.jsx` replaces failed informative images with text and leaves the slideshow's gradient visible if its decorative image fails. Map failures leave the rest of About Us available.
- **Medium — Deployment configuration.** No hosting provider or security headers were configured. `deploy/static-host/` contains example response headers and a Netlify rewrite. `DEPLOYMENT-SECURITY.md` explains provider differences, HTTPS, HSTS and route handling. These protections require deployment configuration.
- **Low — Compose destination and links.** `src/emailComposition.js` restricts opening to the expected Gmail endpoint and configured recipient. New-tab links explicitly use `noopener noreferrer`. Navigation data uses fixed destinations, and the new tests check their schemes and local routes.
- **Low — Navigation interaction.** `src/components/layout/DropdownMenu.jsx` now allows a second desktop click to close a hovered menu. Existing hover, keyboard and mobile interactions are retained.

React renders content as text. The reviewed source contains no `dangerouslySetInnerHTML`, raw HTML insertion, dynamic code execution or user-controlled navigation destinations. Form values are encoded with `encodeURIComponent` and cannot add compose parameters. The map is local SVG data. Google Fonts and YouTube embeds are the existing third-party resources.

## Dependency security

`npm audit --json` returned zero known advisories before and after the changes, covering 102 dependencies. The installed tree contains the existing React, Vite, Tailwind, Lucide and lint tooling. No packages were added or updated. Platform-specific optional dependencies for other operating systems were not installed locally. Recheck advisories regularly.

## Environment and credentials

No environment files or private-key files were found in the project scan. Source and built JavaScript, CSS and HTML were checked for common credential patterns without finding matches. This is a pattern-based check and cannot detect every secret. The office email and public contact details are intentional. `.gitignore` now excludes private environment files.

The project appears untracked inside a parent Git repository. There is no project-specific tracked history available to verify past commits. If the project was previously published elsewhere, review that repository's history and rotate any exposed credentials.

## Form security

Contact Us requires name, email, phone and country. Partnership Types requires email. Optional fields and selected collaboration options are preserved. Gmail receives the configured office address, the appropriate subject and the encoded body. Unicode, punctuation and line breaks were checked. The form stays on the page, and a manual Gmail link is offered when a tab is blocked.

The browser does not send email. Visitors review and send it in Gmail. The compose URL contains the submitted information and is shared with Google when opened. Frontend validation and the click guard cannot prevent spam or enforce trusted server-side controls. There is no email backend.

## Error handling

Unknown paths render the existing Not Found page with a homepage link. The regional map has a local fallback if rendering fails. Images have a fallback, and YouTube embeds retain direct video links. Cross-origin video failures cannot reliably be detected by the parent page. Error boundaries catch rendering failures in descendants, and development builds log diagnostic details.

## Application reliability verification

### Routes and assets

Local Chrome checks covered all 19 configured routes and an unknown route at 1440, 768 and 390 pixels. The checks found no broken loaded images, horizontal overflow, unexpected console errors or CSP violations under the example headers.

### Slideshow and navigation

Checked playback, pause, previous and next controls, map zoom/reset and country selection, keyboard dropdown operation, desktop mouse closing, mobile navigation and browser back/forward. Timers and document listeners have cleanup functions.

### Forms and failure handling

Both forms were tested independently with required fields, special characters and multiline values. The generated Gmail URLs and blocked-tab fallback were inspected. Oversized encoded messages were rejected. A missing image and a simulated React rendering error produced their expected fallbacks.

Gmail opening and third-party resources were intercepted during browser testing. Live Gmail authentication, video playback and external destination availability were not verified. The local browser test used a temporary server serving the production build with the example response headers.

## Production readiness

`npm test` passed all 9 tests. `npm run lint` and `npm run build` passed. The build produced no source maps. The example CSP permits existing font and video origins, local assets and the map's inline transform styles. The actual hosting response headers, HTTPS and nested-route behavior still require verification after deployment.

## Remaining issues

- Configure HTTPS, security headers and SPA routing on the selected host. Verify missing asset responses and whether true HTTP 404 status codes are needed for unknown pages.
- Check real third-party availability and Gmail authentication on the deployed site.
- Review any prior repository history separately for credentials. No historical secret scan was possible for this untracked project.

## Final assessment

**Ready for publication after specified deployment configurations.** No critical or high-priority issues were identified in the reviewed scope. The assessment depends on applying and verifying the hosting protections described in `DEPLOYMENT-SECURITY.md`.
