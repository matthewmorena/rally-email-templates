import type { ReactElement } from "react";
import { render, toPlainText } from "react-email";

import {
  VenueInvitationEmail,
  venueInvitationSubject,
  type VenueInvitationEmailProps,
} from "./templates/VenueInvitationEmail";

import {
  RsvpConfirmationEmail,
  rsvpConfirmationSubject,
  type RsvpConfirmationEmailProps,
} from "./templates/RsvpConfirmationEmail";

import {
  UpcomingGamesDigestEmail,
  upcomingGamesDigestSubject,
  type UpcomingGamesDigestEmailProps,
} from "./templates/UpcomingGamesDigestEmail";

import {
  WelcomeEmail,
  welcomeSubject,
  type WelcomeEmailProps,
} from "./templates/WelcomeEmail";

export interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
}

async function renderEmail(
  subject: string,
  template: ReactElement,
): Promise<RenderedEmail> {
  const html = await render(template);

  return {
    subject,
    html,
    text: toPlainText(html),
  };
}

export function renderVenueInvitation(
  props: VenueInvitationEmailProps,
): Promise<RenderedEmail> {
  return renderEmail(
    venueInvitationSubject,
    <VenueInvitationEmail {...props} />,
  );
}

export function renderRsvpConfirmation(
  props: RsvpConfirmationEmailProps,
): Promise<RenderedEmail> {
  return renderEmail(
    rsvpConfirmationSubject,
    <RsvpConfirmationEmail {...props} />,
  );
}

export function renderUpcomingGamesDigest(
  props: UpcomingGamesDigestEmailProps,
): Promise<RenderedEmail> {
  return renderEmail(
    upcomingGamesDigestSubject,
    <UpcomingGamesDigestEmail {...props} />,
  );
}

export function renderWelcome(
  props: WelcomeEmailProps,
): Promise<RenderedEmail> {
  return renderEmail(welcomeSubject, <WelcomeEmail {...props} />);
}
