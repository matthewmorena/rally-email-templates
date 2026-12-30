import type { CSSProperties } from "react";
import { Heading, Link, Section, Text } from "react-email";

import { EmailButton } from "../components/EmailButton";
import { EmailLayout } from "../components/EmailLayout";
import { MarketingFooter } from "../components/MarketingFooter";
import {
  ResponsiveGameGrid,
  responsiveGameGridCss,
} from "../components/ResponsiveGameGrid";
import { theme } from "../styles/theme";
import { formatEasternFixtureTime, parseInstant } from "../utils/dates";
import { requireHttpsUrl } from "../utils/urls";

export interface DigestGame {
  id: string;
  homeTeam: string;
  awayTeam: string;
  competition?: string;
  kickoffAt: string;
  gameUrl: string;
}

export interface UpcomingGamesDigestEmailProps {
  recipientName?: string;
  games: readonly DigestGame[];
  gamesUrl: string;
  mailingAddress: string;
  unsubscribeUrl: string;
}

export const upcomingGamesDigestSubject = "Games to get together for";

function prepareGames(games: readonly DigestGame[]) {
  const ids = new Set<string>();

  // Copy and sort: the caller's input order is never mutated.
  return games.map((game) => {
    const id = game.id.trim();
    const homeTeam = game.homeTeam.trim();
    const awayTeam = game.awayTeam.trim();
    if (!id || !homeTeam || !awayTeam) {
      throw new Error("Each game requires an id and both team names.");
    }
    if (ids.has(id)) {
      throw new Error("Digest game ids must be unique.");
    }
    ids.add(id);
    return {
      id,
      homeTeam,
      awayTeam,
      competition: game.competition?.trim(),
      kickoff: parseInstant(game.kickoffAt),
      gameUrl: requireHttpsUrl(game.gameUrl),
    };
  }).sort((a, b) => a.kickoff.getTime() - b.kickoff.getTime());
}

export function UpcomingGamesDigestEmail({
  recipientName,
  games,
  gamesUrl,
  mailingAddress,
  unsubscribeUrl,
}: UpcomingGamesDigestEmailProps) {
  const name = recipientName?.trim();
  const [featured, ...upcoming] = prepareGames(games);
  const browseUrl = requireHttpsUrl(gamesUrl);

  return (
    <EmailLayout
      preview={featured
        ? "See the upcoming games and find a place to watch together."
        : "Explore the latest games on Rally."}
      footerNote="You're receiving this update from Rally."
      footerContent={<MarketingFooter {...{ mailingAddress, unsubscribeUrl }} />}
      headContent={<style>{responsiveGameGridCss}</style>}
    >
      <Text style={styles.eyebrow}>On the schedule</Text>
      <Heading as="h1" style={styles.heading}>
        Games to get together for.
      </Heading>
      <Text style={styles.paragraph}>
        {name ? `Hi ${name},` : "Hi there,"} a good game is even better
        with company. {featured
          ? "Here’s a look at what’s coming up next."
          : "There are no upcoming games in this roundup just yet."}
      </Text>

      {featured && (
        <Section style={styles.featured}>
          <Text style={styles.featureLabel}>Next on the schedule</Text>
          {featured.competition && (
            <Text style={styles.featureMeta}>{featured.competition}</Text>
          )}
          <Heading as="h2" style={styles.featureTeam}>
            {featured.homeTeam}<br />
            <span style={styles.versus}>vs.</span><br />
            {featured.awayTeam}
          </Heading>
          <Text style={styles.featureDate}>
            {formatEasternFixtureTime(featured.kickoff)}
          </Text>
          <EmailButton href={featured.gameUrl}>Find a place to watch</EmailButton>
        </Section>
      )}

      {upcoming.length > 0 && (
        <>
          <Heading as="h2" style={styles.sectionHeading}>
            More upcoming games
          </Heading>
          <ResponsiveGameGrid
            items={upcoming.map((game) => ({
              key: game.id,
              content: (
                <>
                  <Text style={styles.cardDate}>{formatEasternFixtureTime(game.kickoff)}</Text>
                  {game.competition && <Text style={styles.cardMeta}>{game.competition}</Text>}
                  <Heading as="h3" style={styles.cardHeading}>
                    <Link href={game.gameUrl} style={styles.gameLink}>
                      {game.homeTeam} vs. {game.awayTeam}
                    </Link>
                  </Heading>
                </>
              ),
            }))}
          />
          <Text style={styles.smallNote}>Select a matchup to find places showing it.</Text>
        </>
      )}

      <Text style={styles.paragraph}>
        {featured
          ? "Looking for another game? See what else is on the schedule."
          : "Check the games page for the latest schedule."}
      </Text>
      <EmailButton href={browseUrl}>Explore all games</EmailButton>
    </EmailLayout>
  );
}

const styles = {
  eyebrow: {
    fontSize: "12px",
    lineHeight: "18px",
    letterSpacing: "1px",
    textTransform: "uppercase",
    fontWeight: 700,
    margin: "0 0 10px",
  },
  heading: {
    fontFamily: theme.typography.display,
    fontSize: "36px",
    lineHeight: "40px",
    fontWeight: 500,
    margin: "0 0 20px",
  },
  paragraph: {
    fontSize: "16px",
    lineHeight: "26px",
    margin: "0 0 20px",
  },
  featured: {
    backgroundColor: theme.colors.brand,
    color: theme.colors.onBrand,
    padding: "24px",
    margin: "0 0 26px",
  },
  featureLabel: {
    color: theme.colors.brandDot,
    fontSize: "12px",
    lineHeight: "18px",
    letterSpacing: "1px",
    textTransform: "uppercase",
    fontWeight: 700,
    margin: "0 0 12px",
  },
  featureMeta: {
    color: theme.colors.onBrand,
    fontSize: "14px",
    lineHeight: "20px",
    margin: "0 0 8px",
  },
  featureTeam: {
    color: theme.colors.onBrand,
    fontSize: "27px",
    lineHeight: "34px",
    fontWeight: 700,
    margin: 0,
    overflowWrap: "break-word",
  },
  versus: {
    color: theme.colors.brandDot,
    fontSize: "15px",
    fontWeight: 400,
  },
  featureDate: {
    color: theme.colors.onBrand,
    fontSize: "15px",
    lineHeight: "22px",
    margin: "14px 0 20px",
  },
  sectionHeading: {
    fontSize: "22px",
    lineHeight: "28px",
    fontWeight: 700,
    margin: "0 0 16px",
  },
  cardDate: {
    fontSize: "13px",
    lineHeight: "20px",
    fontWeight: 700,
    margin: "0 0 8px",
  },
  cardMeta: {
    color: theme.colors.mutedForeground,
    fontSize: "13px",
    lineHeight: "18px",
    margin: "0 0 8px",
  },
  cardHeading: {
    fontSize: "19px",
    lineHeight: "25px",
    fontWeight: 700,
    margin: 0,
    overflowWrap: "break-word",
  },
  gameLink: {
    color: theme.colors.foreground,
    textDecoration: "underline",
  },
  smallNote: {
    color: theme.colors.mutedForeground,
    fontSize: "13px",
    lineHeight: "20px",
    margin: "0 0 24px",
  },
} satisfies Record<string, CSSProperties>;
