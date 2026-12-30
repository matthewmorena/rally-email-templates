# Welcome hero

`welcome-hero.jpg` is an original AI-generated illustration (OpenAI
image generation) created in December 2026 for the Rally email
showcase. It depicts fictional football fans in an unbranded
neighborhood pub, not an actual Rally gathering. No stock image,
team crest, or third-party sports photography was sourced.

The generated landscape image was resized to 1100 pixels wide and
compressed to JPEG for email delivery. The welcome template uses
a 550-pixel desktop width (with a 3:2 height fallback), fluid CSS
width, and descriptive alt text. Its headline, copy, and CTA are
live HTML and remain useful even if the image is missing or blocked.

The showcase build copies `site/assets/` to `dist/assets/`. The
welcome example uses the public GitHub Pages HTTPS URL for this image,
so its HTML is suitable for an externally hosted image rather than
a relative file or embedded data URI. It will resolve once the updated
showcase is deployed. Before the first deployment, local browser
previews may show the alt text; the JPEG is available in `site/assets/`.
A privately hosted production asset can be supplied via `heroImage.url`.
