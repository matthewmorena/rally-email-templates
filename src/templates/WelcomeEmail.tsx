import type { CSSProperties } from "react";
import { Heading, Img, Section, Text } from "react-email";

import { EmailButton } from "../components/EmailButton";
import { EmailLayout } from "../components/EmailLayout";
import { MarketingFooter } from "../components/MarketingFooter";
import { theme } from "../styles/theme";
import { requireHttpsUrl } from "../utils/urls";

export interface WelcomeEmailProps {
  recipientName?: string;
  gamesUrl: string;
  mailingAddress: string;
  unsubscribeUrl: string;
  heroImage?: {
    url: string;
    alt: string;
    // Use a 3:2 landscape image for the fixed-dimension email fallback.
  };
}

export const welcomeSubject = "Welcome to Rally";

const imageWidth = theme.layout.maxWidth - 48 - 2;

export function WelcomeEmail({
  recipientName,
  gamesUrl,
  mailingAddress,
  unsubscribeUrl,
  heroImage,
}: WelcomeEmailProps) {
  const name = recipientName?.trim();
  const browseUrl = requireHttpsUrl(gamesUrl);

  if (heroImage && !heroImage.alt.trim()) {
    throw new Error("A descriptive hero image alt text is required.");
  }

  return (
    <EmailLayout
      preview="Find your game, find your people, and watch together."
      footerNote="You're receiving this welcome email from Rally."
      footerContent={<MarketingFooter {...{ mailingAddress, unsubscribeUrl }} />}
    >
      <Section style={styles.hero}>
        {heroImage && (
          <Img
            src={requireHttpsUrl(heroImage.url)}
            alt={heroImage.alt.trim()}
            width={imageWidth}
            height={Math.round(imageWidth * 2 / 3)}
            style={styles.heroImage}
          />
        )}
        <Section style={styles.heroContent}>
          <Heading as="h1" style={styles.heading}>
            A game is better<br /> <em>with company.</em>
          </Heading>
          <Text style={styles.heroText}>
            {name ? `Welcome to Rally, ${name}.` : "Welcome to Rally."}
            {" "}You don't have to watch the next match alone.
          </Text>
          <EmailButton href={browseUrl}>Find your first game</EmailButton>
        </Section>
      </Section>

      <Text style={styles.paragraph}>
        Rally helps you find places showing your game and gatherings
        with fans who want to watch together.
      </Text>

      <Heading as="h2" style={styles.sectionHeading}>Get together for the game</Heading>
      <Section style={styles.step}>
        <Heading as="h3" style={styles.stepHeading}>Find a game.</Heading>
        <Text style={styles.stepText}>Browse the upcoming schedule for a matchup you care about.</Text>
      </Section>
      <Section style={styles.step}>
        <Heading as="h3" style={styles.stepHeading}>Find a place.</Heading>
        <Text style={styles.stepText}>Discover venues showing that game.</Text>
      </Section>
      <Section style={styles.lastStep}>
        <Heading as="h3" style={styles.stepHeading}>Find your people.</Heading>
        <Text style={styles.stepText}>Join a Rally or organize a watch party of your own.</Text>
      </Section>

      <Text style={styles.paragraph}>
        See you for the next one.
      </Text>
      <Text style={styles.signoff}>The Rally team</Text>
    </EmailLayout>
  );
}

const styles = {
  hero: {
    backgroundColor: theme.colors.brand,
    color: theme.colors.onBrand,
    margin: "0 0 24px",
  },
  heroImage: {
    display: "block",
    width: "100%",
    maxWidth: `${imageWidth}px`,
    height: "auto",
    border: 0,
    backgroundColor: theme.colors.soft,
    color: theme.colors.foreground,
    fontFamily: theme.typography.sans,
    fontSize: "14px",
    lineHeight: "20px",
  },
  heroContent: {
    padding: "24px",
  },
  heading: {
    color: theme.colors.onBrand,
    fontFamily: theme.typography.display,
    fontSize: "34px",
    lineHeight: "39px",
    fontWeight: 500,
    margin: "0 0 16px",
  },
  heroText: {
    color: theme.colors.onBrand,
    fontSize: "16px",
    lineHeight: "25px",
    margin: "0 0 20px",
  },
  paragraph: {
    fontSize: "16px",
    lineHeight: "26px",
    margin: "0 0 20px",
  },
  sectionHeading: {
    fontSize: "22px",
    fontWeight: 700,
    lineHeight: "28px",
    margin: "0 0 16px",
  },
  step: {
    backgroundColor: theme.colors.soft,
    padding: "16px",
    margin: "0 0 8px",
  },
  lastStep: {
    backgroundColor: theme.colors.soft,
    padding: "16px",
    margin: "0 0 24px",
  },
  stepHeading: {
    fontSize: "17px",
    fontWeight: 700,
    lineHeight: "23px",
    margin: "0 0 4px",
  },
  stepText: {
    fontSize: "15px",
    lineHeight: "24px",
    margin: 0,
  },
  signoff: {
    fontSize: "15px",
    lineHeight: "22px",
    fontWeight: 700,
    margin: "-8px 0 0",
  },
} satisfies Record<string, CSSProperties>;
