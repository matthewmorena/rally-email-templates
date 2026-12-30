import {
  UpcomingGamesDigestEmail,
  type UpcomingGamesDigestEmailProps,
} from "../templates/UpcomingGamesDigestEmail";

export const upcomingGamesDigestExample: UpcomingGamesDigestEmailProps = {
  recipientName: "Jordan",
  games: [
    {
      id: "northbridge-kingsport",
      homeTeam: "Northbridge FC",
      awayTeam: "Kingsport Athletic",
      competition: "Sample League",
      kickoffAt: "2027-01-16T18:00:00Z",
      gameUrl: "https://example.com/games/northbridge-kingsport",
    },
    {
      id: "eastfield-harbor",
      homeTeam: "Eastfield United",
      awayTeam: "Harbor Town",
      competition: "Sample League",
      kickoffAt: "2027-01-16T20:30:00Z",
      gameUrl: "https://example.com/games/eastfield-harbor",
    },
    {
      id: "oakwood-riverside",
      homeTeam: "Oakwood Rovers",
      awayTeam: "Riverside City",
      competition: "Sample League",
      kickoffAt: "2027-01-17T16:00:00Z",
      gameUrl: "https://example.com/games/oakwood-riverside",
    },
    {
      id: "westhaven-millbrook",
      homeTeam: "Westhaven FC",
      awayTeam: "Millbrook Sporting",
      competition: "Sample Cup",
      kickoffAt: "2027-01-17T19:00:00Z",
      gameUrl: "https://example.com/games/westhaven-millbrook",
    },
  ],
  gamesUrl: "https://example.com/games",
  mailingAddress: "123 Example Street, Sample City (demo)",
  unsubscribeUrl: "https://example.com/unsubscribe",
};

export default function UpcomingGamesDigestPreview() {
  return <UpcomingGamesDigestEmail {...upcomingGamesDigestExample} />;
}
