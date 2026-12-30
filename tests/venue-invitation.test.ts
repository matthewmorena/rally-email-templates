import { describe, expect, it } from "vitest";

import { renderVenueInvitation } from "../src/render";
import {
  venueInvitationExample,
} from "../src/examples/venue-invitation";

describe("Venue invitation", () => {
  it("renders a subject, HTML, and plain text", async () => {
    const email = await renderVenueInvitation(
      venueInvitationExample,
    );

    expect(email.subject).toBe(
      "Bring fans together at your venue with Rally",
    );
    expect(email.html).toContain("<html");
    expect(email.html).toContain("The Corner House");
    expect(email.text).toContain("The Corner House");
  });

  it("falls back to a generic greeting", async () => {
    const email = await renderVenueInvitation({
      ...venueInvitationExample,
      recipientName: "",
    });

    expect(email.text).toContain("Hi there,");
  });

  it("includes the marketing footer", async () => {
    const email = await renderVenueInvitation(
      venueInvitationExample,
    );

    expect(email.text).toContain(
      "Unsubscribe from Rally marketing emails",
    );
    expect(email.text).toContain(
      venueInvitationExample.mailingAddress,
    );
    expect(email.html).toContain(
      venueInvitationExample.unsubscribeUrl,
    );
  });

  it("rejects an empty mailing address", async () => {
    await expect(
      renderVenueInvitation({
        ...venueInvitationExample,
        mailingAddress: " ",
      }),
    ).rejects.toThrow();
  });

  it("rejects an unsafe unsubscribe URL", async () => {
    await expect(
      renderVenueInvitation({
        ...venueInvitationExample,
        unsubscribeUrl: "javascript:alert(1)",
      }),
    ).rejects.toThrow();
  });

  it("escapes dynamic HTML content", async () => {
    const email = await renderVenueInvitation({
      ...venueInvitationExample,
      venueName: "<script>alert(1)</script>",
    });

    expect(email.html).not.toContain(
      "<script>alert(1)</script>",
    );
    expect(email.html).toContain("&lt;script&gt;");
  });

  it("rejects an empty venue name", async () => {
    await expect(
      renderVenueInvitation({
        ...venueInvitationExample,
        venueName: " ",
      }),
    ).rejects.toThrow();
  });
});