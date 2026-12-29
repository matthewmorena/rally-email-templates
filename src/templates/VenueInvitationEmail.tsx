import type { CSSProperties } from "react";
import { Heading, Section, Text } from "react-email";

import { EmailButton } from "../components/EmailButton";
import { EmailLayout } from "../components/EmailLayout";
import { MarketingFooter } from "../components/MarketingFooter";
import { theme } from "../styles/theme";

export interface VenueInvitationEmailProps {
  recipientName?: string;
  venueName: string;
  learnMoreUrl: string;
  mailingAddress: string;
  unsubscribeUrl: string;
}

export const venueInvitationSubject =
  "Bring fans together at your venue with Rally";

export function VenueInvitationEmail({
  recipientName,
  venueName,
  learnMoreUrl,
  mailingAddress,
  unsubscribeUrl,
}: VenueInvitationEmailProps) {
  const name = recipientName?.trim();
  const venue = venueName.trim();

  if (!venue) {
    throw new Error("A venue name is required.");
  }

  return (
    <EmailLayout
      preview="Help sports fans discover where to watch together."
      footerNote="This is a promotional invitation from Rally."
      footerContent={
        <MarketingFooter
          mailingAddress={mailingAddress}
          unsubscribeUrl={unsubscribeUrl}
        />
      }
    >
      <Heading as="h1" style={styles.heading}>
        Bring fans together at your venue.
      </Heading>

      <Text style={styles.paragraph}>
        {name ? `Hi ${name},` : "Hi there,"}
      </Text>

      <Text style={styles.paragraph}>
        Rally helps sports fans discover venues showing
        the games they care about and connect with other
        fans who want to watch together.
      </Text>

      <Text style={styles.paragraph}>
        We'd love for <strong>{venue}</strong> to be
        part of it.
      </Text>

      <Section style={styles.callout}>
        <Heading as="h2" style={styles.sectionHeading}>
          How Rally works
        </Heading>

        <Text style={styles.step}>
          <strong>Find a game.</strong>
          <br />
          Fans discover upcoming matchups.
        </Text>

        <Text style={styles.step}>
          <strong>Find a place.</strong>
          <br />
          They find venues showing their game.
        </Text>

        <Text style={styles.lastStep}>
          <strong>Get together.</strong>
          <br />
          Supporters organize and join watch parties.
        </Text>
      </Section>

      <Text style={styles.paragraph}>
        Interested in getting involved? Discover what
        Rally is all about.
      </Text>

      <EmailButton href={learnMoreUrl}>
        Learn more about Rally
      </EmailButton>
    </EmailLayout>
  );
}

const styles = {
  heading: {
    fontFamily: theme.typography.display,
    color: theme.colors.foreground,
    fontSize: "36px",
    fontWeight: 500,
    lineHeight: "40px",
    margin: "0 0 24px",
  },
  paragraph: {
    fontSize: "16px",
    lineHeight: "26px",
    margin: "0 0 20px",
  },
  callout: {
    backgroundColor: theme.colors.soft,
    padding: "24px",
    margin: "4px 0 24px",
  },
  sectionHeading: {
    fontSize: "20px",
    fontWeight: 700,
    lineHeight: "26px",
    margin: "0 0 16px",
  },
  step: {
    fontSize: "15px",
    lineHeight: "24px",
    margin: "0 0 16px",
  },
  lastStep: {
    fontSize: "15px",
    lineHeight: "24px",
    margin: 0,
  },
} satisfies Record<string, CSSProperties>;