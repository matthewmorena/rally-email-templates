import type { CSSProperties, ReactNode } from "react";
import {
  Body,
  Container,
  Head,
  Html,
  Preview,
  Section,
  Text,
} from "react-email";

import { theme } from "../styles/theme";

interface EmailLayoutProps {
  preview: string;
  footerNote: string;
  footerContent?: ReactNode;
  children: ReactNode;
  headContent?: ReactNode;
}

export function EmailLayout({
  preview,
  footerNote,
  footerContent,
  children,
  headContent,
}: EmailLayoutProps) {
  return (
    <Html lang="en">
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />
        {headContent}
      </Head>
      <Preview>{preview}</Preview>

      <Body style={styles.body}>
        <Container style={styles.container}>
          <Section style={styles.header}>
            <Text style={styles.brandmark}>
              Rally<span style={styles.brandDot}>.</span>
            </Text>
          </Section>

          <Section style={styles.content}>
            {children}
          </Section>

          <Section style={styles.footer}>
            <Text style={styles.footerTagline}>
              For the game. For the company.
            </Text>

            <Text style={styles.footerNote}>
              {footerNote}
            </Text>

            {footerContent}
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const styles = {
  body: {
    backgroundColor: theme.colors.background,
    color: theme.colors.foreground,
    fontFamily: theme.typography.sans,
    margin: 0,
    padding: "24px 12px",
  },
  container: {
    backgroundColor: theme.colors.surface,
    maxWidth: `${theme.layout.maxWidth}px`,
    margin: "0 auto",
    border: `1px solid ${theme.colors.border}`,
  },
  header: {
    backgroundColor: theme.colors.brand,
    padding: "20px 24px",
  },
  brandmark: {
    color: theme.colors.onBrand,
    fontSize: "32px",
    fontWeight: 800,
    letterSpacing: "-1.6px",
    lineHeight: "36px",
    margin: 0,
  },
  brandDot: {
    color: theme.colors.brandDot,
  },
  content: {
    padding: "32px 24px",
  },
  footer: {
    backgroundColor: theme.colors.soft,
    borderTop: `1px solid ${theme.colors.border}`,
    padding: "24px",
  },
  footerTagline: {
    fontSize: "14px",
    lineHeight: "20px",
    fontWeight: 700,
    margin: "0 0 8px",
  },
  footerNote: {
    color: theme.colors.mutedForeground,
    fontSize: "13px",
    lineHeight: "20px",
    margin: 0,
  },
} satisfies Record<string, CSSProperties>;