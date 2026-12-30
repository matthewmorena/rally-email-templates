import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import {
  renderVenueInvitation,
  renderRsvpConfirmation,
  renderUpcomingGamesDigest,
  renderWelcome,
} from "../src/render";

import {
  venueInvitationExample,
} from "../src/examples/venue-invitation";

import {
  rsvpConfirmationExample,
} from "../src/examples/rsvp-confirmation";

import { upcomingGamesDigestExample } from "../src/examples/upcoming-games-digest";
import { welcomeExample } from "../src/examples/welcome";

const outputDirectory = path.resolve("dist", "emails");

const emails = [
  {
    id: "upcoming-games-digest",
    title: "Upcoming Games Digest",
    email: await renderUpcomingGamesDigest(upcomingGamesDigestExample),
    category: "Marketing",
    description: "An upcoming fixture roundup with a featured game and responsive matchup cards.",
    source: "src/templates/UpcomingGamesDigestEmail.tsx",
    supportingSources: [
      {
        title: "Responsive grid source",
        source: "src/components/ResponsiveGameGrid.tsx",
      },
    ],
  },
  {
    id: "welcome",
    title: "Welcome to Rally",
    email: await renderWelcome(welcomeExample),
    category: "Lifecycle marketing",
    description: "A welcome campaign with an original image, live text, and guidance for new fans.",
    source: "src/templates/WelcomeEmail.tsx",
  },
  {
    id: "venue-invitation",
    title: "Venue Invitation",
    email: await renderVenueInvitation(venueInvitationExample),
    category: "Marketing",
    description: "A personalized introduction for prospective Rally venues.",
    source: "src/templates/VenueInvitationEmail.tsx",
  },
  {
    id: "rsvp-confirmation",
    title: "RSVP Confirmation",
    email: await renderRsvpConfirmation(rsvpConfirmationExample),
    category: "Transactional",
    description: "A confirmation with fixture, gathering, and venue details.",
    source: "src/templates/RsvpConfirmationEmail.tsx",
  },
];

await mkdir(outputDirectory, { recursive: true });

const manifest = [];

for (const {
  id,
  title,
  category,
  description,
  source,
  supportingSources,
  email,
} of emails) {
  const htmlFile = `${id}.html`;
  const textFile = `${id}.txt`;

  await Promise.all([
    writeFile(
      path.join(outputDirectory, htmlFile),
      email.html,
      "utf8",
    ),
    writeFile(
      path.join(outputDirectory, textFile),
      email.text,
      "utf8",
    ),
  ]);

  manifest.push({
    id,
    title,
    category,
    description,
    source,
    supportingSources,
    subject: email.subject,
    html: htmlFile,
    text: textFile,
  });

  console.log(`Rendered ${title}`);
}

await writeFile(
  path.join(outputDirectory, "manifest.json"),
  JSON.stringify(manifest, null, 2),
  "utf8",
);

console.log(`\nEmails exported to ${outputDirectory}`);