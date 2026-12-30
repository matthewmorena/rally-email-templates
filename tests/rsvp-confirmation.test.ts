import { describe, expect, it } from "vitest";

import { renderRsvpConfirmation } from "../src/render";
import {
  rsvpConfirmationExample,
} from "../src/examples/rsvp-confirmation";

describe("RSVP confirmation", () => {
  it("renders a subject, HTML, and plain text", async () => {
    const email = await renderRsvpConfirmation(
      rsvpConfirmationExample,
    );

    expect(email.subject).toBe(
      "Your Rally RSVP is confirmed",
    );
    expect(email.html).toContain("<html");
    expect(email.text).toContain("The Corner House");
    expect(email.text).toContain("Northbridge FC");
    expect(email.text).toContain("Kingsport Athletic");
  });

  it("includes distinct gathering and kickoff times", async () => {
    const email = await renderRsvpConfirmation(
      rsvpConfirmationExample,
    );

    expect(email.text).toContain("Rally starts");
    expect(email.text).toContain("Game kickoff");
    expect(email.text).toMatch(/12:30\s*PM\s*EST/);
    expect(email.text).toMatch(/1:00\s*PM\s*EST/);
  });

  it("omits a duplicate kickoff time", async () => {
    const email = await renderRsvpConfirmation({
      ...rsvpConfirmationExample,
      gameKickoffAt: "2027-01-16T12:30:00-05:00",
    });

    expect(email.text).not.toContain("Game kickoff");
  });

  it("handles an unnamed recipient", async () => {
    const email = await renderRsvpConfirmation({
      ...rsvpConfirmationExample,
      recipientName: "",
    });

    expect(email.text).toContain("Your RSVP for");
  });

  it("rejects an invalid timestamp", async () => {
    await expect(
      renderRsvpConfirmation({
        ...rsvpConfirmationExample,
        rallyStartsAt: "invalid-date",
      }),
    ).rejects.toThrow();
  });

  it("rejects an unsafe CTA URL", async () => {
    await expect(
      renderRsvpConfirmation({
        ...rsvpConfirmationExample,
        rallyUrl: "javascript:alert(1)",
      }),
    ).rejects.toThrow();
  });

  it("rejects an empty venue address", async () => {
    await expect(
      renderRsvpConfirmation({
        ...rsvpConfirmationExample,
        venueAddress: " ",
      }),
    ).rejects.toThrow();
  });
});