import type { CSSProperties } from "react";
import { Heading, Section, Text } from "react-email";

import { EmailButton } from "../components/EmailButton";
import { EmailLayout } from "../components/EmailLayout";
import { theme } from "../styles/theme";
import {
  formatEasternDateTime,
  parseInstant,
} from "../utils/dates";

export interface RsvpConfirmationEmailProps {
  recipientName?: string;
  rallyName: string;
  homeTeam: string;
  awayTeam: string;
  competition?: string;
  rallyStartsAt: string;
  gameKickoffAt?: string;
  venueName: string;
  venueAddress: string;
  rallyUrl: string;
}

export const rsvpConfirmationSubject =
  "Your Rally RSVP is confirmed";

export function RsvpConfirmationEmail({
  recipientName,
  rallyName,
  homeTeam,
  awayTeam,
  competition,
  rallyStartsAt,
  gameKickoffAt,
  venueName,
  venueAddress,
  rallyUrl,
}: RsvpConfirmationEmailProps) {
  const name = recipientName?.trim();

  const startsAt = parseInstant(rallyStartsAt);
  const kickoffAt =
    gameKickoffAt !== undefined
      ? parseInstant(gameKickoffAt)
      : undefined;

  const showKickoff =
    kickoffAt !== undefined &&
    kickoffAt.getTime() !== startsAt.getTime();

  const requiredFields = {
    rallyName,
    homeTeam,
    awayTeam,
    venueName,
    venueAddress,
  };

  for (const [field, value] of Object.entries(requiredFields)) {
    if (!value.trim()) {
      throw new Error(`${field} is required.`);
    }
  }

  return (
    <EmailLayout
      preview={`You're going to ${rallyName}. View your gathering details.`}
      footerNote="You received this email because you confirmed your RSVP for a Rally."
    >
      <Heading as="h1" style={styles.heading}>
        You're going.
      </Heading>

      <Text style={styles.paragraph}>
        {name ? `Hi ${name}, your` : "Your"} RSVP for{" "}
        <strong>{rallyName}</strong> is confirmed.
      </Text>

      <Section style={styles.fixture}>
        {competition?.trim() && (
          <Text style={styles.competition}>
            {competition}
          </Text>
        )}

        <Text style={styles.team}>
          {homeTeam}
        </Text>

        <Text style={styles.versus}>
          vs.
        </Text>

        <Text style={styles.team}>
          {awayTeam}
        </Text>
      </Section>

      <Heading as="h2" style={styles.sectionHeading}>
        When and where
      </Heading>

      <Text style={styles.detailLabel}>
        Rally starts
      </Text>

      <Text style={styles.detailValue}>
        {formatEasternDateTime(startsAt)}
      </Text>

      {showKickoff && (
        <>
          <Text style={styles.detailLabel}>
            Game kickoff
          </Text>

          <Text style={styles.detailValue}>
            {formatEasternDateTime(kickoffAt)}
          </Text>
        </>
      )}

      <Text style={styles.detailLabel}>
        Location
      </Text>

      <Text style={styles.venue}>
        {venueName}
      </Text>

      <Text style={styles.address}>
        {venueAddress}
      </Text>

      <EmailButton href={rallyUrl}>
        View Rally
      </EmailButton>

      <Text style={styles.note}>
        Need to change your plans? You can manage your
        RSVP on the Rally page. Your RSVP does not
        guarantee a reservation at the venue.
      </Text>
    </EmailLayout>
  );
}

const styles = {
  heading: {
    fontFamily: theme.typography.display,
    fontSize: "36px",
    fontWeight: 500,
    lineHeight: "40px",
    margin: "0 0 24px",
  },
  paragraph: {
    fontSize: "16px",
    lineHeight: "26px",
    margin: "0 0 24px",
  },
  fixture: {
    backgroundColor: theme.colors.brand,
    color: theme.colors.onBrand,
    padding: "24px",
    margin: "0 0 28px",
  },
  competition: {
    color: theme.colors.brandDot,
    fontSize: "12px",
    fontWeight: 700,
    lineHeight: "18px",
    letterSpacing: "1px",
    textTransform: "uppercase",
    margin: "0 0 16px",
  },
  team: {
    color: theme.colors.onBrand,
    fontSize: "26px",
    fontWeight: 700,
    lineHeight: "32px",
    margin: 0,
  },
  versus: {
    color: theme.colors.brandDot,
    fontSize: "14px",
    lineHeight: "20px",
    margin: "4px 0",
  },
  sectionHeading: {
    fontSize: "22px",
    fontWeight: 700,
    lineHeight: "28px",
    margin: "0 0 20px",
  },
  detailLabel: {
    color: theme.colors.mutedForeground,
    fontSize: "14px",
    lineHeight: "20px",
    margin: "0 0 4px",
  },
  detailValue: {
    fontSize: "16px",
    fontWeight: 600,
    lineHeight: "24px",
    margin: "0 0 20px",
  },
  venue: {
    fontSize: "18px",
    fontWeight: 700,
    lineHeight: "24px",
    margin: 0,
  },
  address: {
    color: theme.colors.mutedForeground,
    fontSize: "15px",
    lineHeight: "24px",
    margin: "4px 0 24px",
  },
  note: {
    color: theme.colors.mutedForeground,
    fontSize: "14px",
    lineHeight: "22px",
    margin: "20px 0 0",
  },
} satisfies Record<string, CSSProperties>;