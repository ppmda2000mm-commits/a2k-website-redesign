# A2000 pre-launch audit

## Scope

Compared the live HTML from a2000.com with the local routes on 21 December 2026. The live navigation returned 19 distinct pages. Text comparison excluded shared navigation and footer, hidden carousel slides and text embedded in images. Original images in page markup were compared to local images using resized pixel comparisons. Background images, embedded video playback and third-party services need independent verification.

## Page checklist

- Home — corrected duplicate H1, removed added promotional labels and fixed carousel pause behavior. Five slides and two video embeds remain. External video playback needs verification.
- About Us — corrected the experience counter to the original 28, retained the original text and map, and moved icons to Lucide. The interactive map is a redesign of the original regional display.
- Mission & Vision — original mission, vision and three competencies present.
- Corporate Culture — original heading spelling, five statements and image present.
- History of the A2000 Name — original paragraphs and two images present. Restored punctuation spacing.
- Product Evolution — original timeline image present. Added full-size image access for small screens.
- Leadership Team — both original image panels present. Added full-size image access for small screens. Text inside panels remains image-based.
- What Does A2000 Do? — five original sections and matching images present.
- International Presence — original country lists and map present. The original end-of-2025 statement remains and needs business confirmation before publication.
- Solutions — restored full original artwork in place of cropped variants. Original descriptions and product destinations retained.
- Partnership Benefits — nine original benefits and corresponding Lucide icons present.
- Partnership Types — three original sections, illustrations and application fields present. Email handoff now provides feedback.
- Contact Us — corrected required phone and country fields, preserved multiple selected collaboration values, and added email handoff feedback. Hero remains image-free.
- Myanmar — original description, address, products and both images present.
- Singapore — original description, address, products and both images present.
- Malaysia — original description, address and images present. The original uses the Singapore team image here too.
- Philippines — original spelling, description, address, products and both images present.
- India — original description and image present.
- Cambodia — original description, address, products and both images present.

## Design and accessibility

Retained the existing palette, typography and layouts. Replaced custom About icons and text arrows with Lucide icons. Corrected navigation disclosures, active states, keyboard dismissal, contact link contrast and image loading. The shared header and footer remain in use. Image-only source text is still embedded in the original artwork.

## Verification

- Chrome automated checks across all 19 routes at 1440, 1280, 768, 390 and 375 CSS pixels found no detected horizontal overflow, broken images, page exceptions or console errors in the tested page scope.
- Reviewed desktop and mobile full-page captures. Lazy-loaded media and external embeds may not appear in full-page captures until scrolled into view.
- Tested dropdowns, mobile navigation and form validity at all five widths. Tested carousel, map zoom and selection, and both email handoff feedback states with test data. No email was sent.
- axe-core WCAG 2 A/AA and 2.1 A/AA checks at 1280 and 390 found no remaining reported violations in the tested scope. Cross-origin iframes were excluded. Manual assistive-technology testing remains advisable.
- Production build and lint pass without warnings.

## External dependencies and launch checks

- Product sites for A2000ERP, Uniq365, UniqPOS and UniqHRM returned HTTP 200. The Facebook news link redirected successfully. The UniqBOT, Khmer Times and GoBusiness URLs returned HTTP 403 to automated requests, so their availability to visitors remains unverified.
- Both forms open the visitor's email client. There is no server-side submission or delivery confirmation. Confirm this meets business requirements before launch.
- Configure production hosting to serve the SPA entry point for direct page URLs. Confirm canonical URLs, indexing and social previews on the intended domain. Client-rendered metadata may need prerendering for crawlers.
- Confirm external video playback and review date-sensitive company statements with the owner. Full original text and visual equivalence for embedded artwork and homepage backgrounds has not been independently certified.

## Assessment

The local build is suitable for stakeholder review. Publication is pending hosting configuration, acceptance of the email handoff, and verification of the external resources and date-sensitive content above.
