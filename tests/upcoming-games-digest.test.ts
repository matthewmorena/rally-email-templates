import { describe, expect, it } from "vitest";

import { upcomingGamesDigestExample as example } from "../src/examples/upcoming-games-digest";
import { renderUpcomingGamesDigest } from "../src/render";

describe("Upcoming games digest", () => {
  it("returns subject, HTML, and plain text with every game and link", async () => {
    const email = await renderUpcomingGamesDigest(example);

    expect(email.subject).toBe("Games to get together for");
    expect(email.html).toContain("<html");
    for (const game of example.games) {
      expect(email.html).toContain(game.homeTeam);
      expect(email.html).toContain(game.awayTeam);
      expect(email.html).toContain(game.gameUrl);
      expect(email.text).toContain(game.homeTeam.toUpperCase());
      expect(email.text).toContain(game.gameUrl);
    }
    expect(email.text).toMatch(/1:00\s*PM\s*EST/);
  });

  it("sorts games chronologically without mutating caller input", async () => {
    const games = [...example.games].reverse();
    const original = games.map((game) => game.id);
    const email = await renderUpcomingGamesDigest({ ...example, games });

    expect(email.text.indexOf("NORTHBRIDGE FC")).toBeLessThan(
      email.text.indexOf("EASTFIELD UNITED"),
    );
    expect(email.text.indexOf("EASTFIELD UNITED")).toBeLessThan(
      email.text.indexOf("OAKWOOD ROVERS"),
    );
    expect(games.map((game) => game.id)).toEqual(original);
  });

  it("emits a responsive two-column table and a full-width odd final card", async () => {
    const email = await renderUpcomingGamesDigest(example);

    expect(email.html).toContain("@media only screen and (max-width: 480px)");
    expect(email.html).toContain("mso-table-lspace: 0pt");
    expect(email.html).toContain("rally-grid-cell");
    expect(email.html).toMatch(/class="rally-grid-cell[^"]*" width="50%"/);
    expect(email.html).toMatch(/class="rally-grid-cell[^"]*" width="100%" colSpan="2"/i);
    expect(email.html).toContain("<!--[if mso]>");
  });

  it("keeps paired cards at equal column widths and preserves long names", async () => {
    const games = example.games.slice(0, 3).map((game, index) =>
      index === 1
        ? { ...game, homeTeam: "Eastfield United Association Football Club" }
        : game,
    );
    const email = await renderUpcomingGamesDigest({ ...example, games });
    expect(email.html).toContain("Eastfield United Association Football Club");
    expect(email.html.match(/class="rally-grid-cell[^"]*" width="50%"/g)).toHaveLength(2);
    expect(email.html).not.toMatch(/class="rally-grid-cell[^"]*" width="100%"/);
  });

  it("renders a single game without an empty grid", async () => {
    const email = await renderUpcomingGamesDigest({
      ...example,
      games: example.games.slice(0, 1),
    });
    expect(email.text).toContain("NORTHBRIDGE FC");
    expect(email.text).not.toContain("MORE UPCOMING GAMES");
    expect(email.html).not.toContain('class="rally-grid"');
  });

  it("renders a useful empty state and generic greeting", async () => {
    const email = await renderUpcomingGamesDigest({
      ...example,
      games: [],
      recipientName: " ",
    });
    expect(email.text).toContain("Hi there,");
    expect(email.text).toContain("no upcoming games");
    expect(email.text).toContain("Explore all games");
    expect(email.html).not.toContain('class="rally-grid"');
  });

  it("omits missing competitions and escapes dynamic team names", async () => {
    const email = await renderUpcomingGamesDigest({
      ...example,
      games: [{
        ...example.games[0]!,
        homeTeam: "<script>alert(1)</script>",
        competition: " ",
      }],
    });
    expect(email.html).not.toContain("<script>alert(1)</script>");
    expect(email.html).toContain("&lt;script&gt;");
    expect(email.text).not.toContain("Sample League");
  });

  it("rejects missing game fields, duplicate ids, and invalid timestamps", async () => {
    const game = example.games[0]!;
    for (const games of [
      [{ ...game, homeTeam: " " }],
      [{ ...game, id: " " }],
      [game, game],
      [{ ...game, kickoffAt: "2027-01-16T12:30:00" }],
    ]) {
      await expect(renderUpcomingGamesDigest({ ...example, games })).rejects.toThrow();
    }
  });

  it("rejects unsafe per-game and browse URLs", async () => {
    await expect(renderUpcomingGamesDigest({
      ...example,
      games: [{ ...example.games[0]!, gameUrl: "javascript:alert(1)" }],
    })).rejects.toThrow();
    await expect(renderUpcomingGamesDigest({
      ...example,
      gamesUrl: "http://example.com/games",
    })).rejects.toThrow();
  });

  it("keeps the marketing footer and validates its fields", async () => {
    const email = await renderUpcomingGamesDigest(example);
    expect(email.text).toContain(example.mailingAddress);
    expect(email.text).toContain("Unsubscribe from Rally marketing emails");
    await expect(renderUpcomingGamesDigest({ ...example, mailingAddress: "" })).rejects.toThrow();
    await expect(renderUpcomingGamesDigest({ ...example, unsubscribeUrl: "javascript:alert(1)" })).rejects.toThrow();
  });
});
