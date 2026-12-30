import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import {
  renderVenueInvitation,
  renderRsvpConfirmation,
} from "../src/render";

import {
  venueInvitationExample,
} from "../src/examples/venue-invitation";

import {
  rsvpConfirmationExample,
} from "../src/examples/rsvp-confirmation";

const outputDirectory = path.resolve("dist", "emails");

const emails = [
  {
    id: "venue-invitation",
    title: "Venue Invitation",
    email: await renderVenueInvitation(venueInvitationExample),
  },
  {
    id: "rsvp-confirmation",
    title: "RSVP Confirmation",
    email: await renderRsvpConfirmation(rsvpConfirmationExample),
  },
];

await mkdir(outputDirectory, { recursive: true });

const manifest = [];

for (const { id, title, email } of emails) {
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