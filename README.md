# Rally Email Templates

Marketing and transactional email templates for Rally, a web
application that helps sports fans discover venues showing their
games and organize watch parties.

This repository provides reusable email components, typed template
interfaces, HTML and plain-text rendering, automated tests, and a
public showcase independent of the private Rally application.

**[View the live showcase](https://matthewmorena.github.io/rally-email-templates/)**

## Templates

| Template | Category | Purpose |
| --- | --- | --- |
| [Venue Invitation](src/templates/VenueInvitationEmail.tsx) | Marketing | Introduce prospective venues to Rally |
| [RSVP Confirmation](src/templates/RsvpConfirmationEmail.tsx) | Transactional | Confirm participation and communicate gathering details |
| [Upcoming Games Digest](src/templates/UpcomingGamesDigestEmail.tsx) | Marketing | Round up upcoming fixtures and help fans find places to watch |
| [Welcome to Rally](src/templates/WelcomeEmail.tsx) | Lifecycle marketing | Introduce new fans to finding games and joining watch parties |

All public examples use fictional recipient, venue, and event data.

## Technical highlights

- Reusable, branded email layout and shared components.
- Typed interfaces for dynamic template content.
- Email-oriented, table-based layouts with inline styling.
- HTML and plain-text output from a shared rendering interface.
- Explicit timezone formatting with daylight saving time handling.
- HTTPS URL validation and required-field validation.
- Marketing-specific footer with address and unsubscribe support.
- Responsive presentation tables with mobile stacking, chronological
  fixture collections, and empty and odd-count layout handling.
- Inline JPEG imagery with descriptive alt text, a fluid width and
  explicit desktop dimensions; the welcome message and CTA remain live text.
- Automated rendering and content validation tests.
- Static showcase deployed through GitHub Actions and GitHub Pages.

## Tech stack

- React Email
- React
- TypeScript
- Vitest
- Node.js
- GitHub Actions
- GitHub Pages

## Getting started

Use the Node.js version specified in `.nvmrc`.

```bash
npm ci --ignore-scripts
npm run dev
```

The development server provides interactive previews of the email
templates using fictional example data.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the email development preview |
| `npm run typecheck` | Run TypeScript type checking |
| `npm test` | Run the automated test suite |
| `npm run render` | Export HTML and plain-text emails |
| `npm run build` | Generate the static showcase |

Generated files are written to `dist/` and are not committed to
the repository.

## Project structure

```text
src/
  components/     Shared email components
  examples/       Fictional preview data
  styles/         Brand and layout tokens
  templates/      Marketing and transactional templates
  utils/          URL and date utilities
  render.tsx      Public rendering interface
scripts/          Rendering and showcase generation
site/             Static showcase assets and original demo imagery
tests/            Automated tests
docs/             Production integration notes
```

## Validation

The test suite covers template rendering, personalization
fallbacks, date formatting, required content, URL validation,
HTML escaping, and marketing footer requirements. Digest tests
also cover chronological ordering, incomplete data, duplicate
game IDs, and collection layout markup. Welcome tests cover
image metadata, omitted imagery, and live text and CTA content.

GitHub Actions runs type checking, tests, and the showcase build
before deployment.

Browser previews and automated tests do not replace testing in
individual email clients.

## Email layout and accessibility

The digest's presentation table uses explicit percentage widths
and inline layout properties as the default. A media query stacks
cards at widths of 480px or less; an odd final card spans the row.
The showcase also links to the responsive grid component source.
The game links use the matchup names as their visible text rather
than identical "View game" links. Dates are formatted in Eastern
Time and do not depend on the rendering machine's timezone.

Both new templates reuse the shared React Email button, which
emits MSO-specific padding markup for classic Outlook. The grid
also includes MSO table spacing declarations. These are compatibility
techniques, not claims of verified rendering in individual clients.

The welcome hero is an original AI-generated illustrative photograph
created for this project. It is not a photograph of a real Rally event.
It contains no licensed stock image or official sports marks. See
[image provenance and preview notes](docs/welcome-image.md).

The image URL must be HTTPS. The text, heading and CTA do not depend
on the image; the template also supports omitting it entirely. Browser
previews should be reviewed with images disabled as well as enabled.

## Production integration

This repository intentionally does not send emails, manage
recipients, or access the private Rally application's data.

The rendering interface is delivery-provider independent.
Amazon SES is being considered for future integration within
the private Rally application.

See [Production Integration](docs/production-integration.md)
for integration boundaries and release prerequisites.

## Known limitations

- Cross-client email rendering has not yet been formally tested.
- Amazon SES delivery is not implemented.
- Marketing consent and unsubscribe processing are not
  implemented in this repository.
- An upstream `domutils` vulnerability was identified during
  initial dependency installation. The dependency audit is
  currently advisory while this issue remains unresolved.
  Remediation is required before production integration.

## About

This is an independent Rally project and a demonstration of
email development, reusable component architecture, and
automated rendering workflows.
