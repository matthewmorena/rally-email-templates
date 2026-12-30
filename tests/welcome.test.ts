import { describe, expect, it } from "vitest";

import { welcomeExample as example } from "../src/examples/welcome";
import { renderWelcome } from "../src/render";

describe("Welcome email", () => {
  it("returns subject, HTML, and useful plain text", async () => {
    const email = await renderWelcome(example);
    expect(email.subject).toBe("Welcome to Rally");
    expect(email.html).toContain("<html");
    expect(email.text).toContain("Welcome to Rally, Jordan.");
    expect(email.text).toContain("Find your first game");
    expect(email.text).toContain(example.gamesUrl);
  });

  it("renders the hero as an inline HTTPS image with alt text and dimensions", async () => {
    const email = await renderWelcome(example);
    expect(email.html).toContain("<img");
    expect(email.html).toContain(`alt="${example.heroImage!.alt}"`);
    expect(email.html).toContain(example.heroImage!.url);
    expect(email.html).toMatch(/width="550"/);
    expect(email.html).toMatch(/height="367"/);
    expect(email.html).toContain("height:auto");
  });

  it("retains the message and CTA when no hero is supplied", async () => {
    const { heroImage, ...withoutImage } = example;
    const email = await renderWelcome(withoutImage);
    expect(email.html).not.toContain("<img");
    expect(email.text).toContain("Welcome to Rally, Jordan.");
    expect(email.text).toContain("Find your first game");
    expect(email.text).toContain("Find your people.".toUpperCase());
    expect(email.html).toContain("<!--[if mso]>");
  });

  it("falls back to a generic greeting", async () => {
    const email = await renderWelcome({ ...example, recipientName: " " });
    expect(email.text).toContain("Welcome to Rally.");
    expect(email.text).not.toContain("Jordan");
  });

  it("rejects unsafe image and CTA URLs and missing alt text", async () => {
    await expect(renderWelcome({
      ...example,
      heroImage: { ...example.heroImage!, url: "http://example.com/image.jpg" },
    })).rejects.toThrow();
    await expect(renderWelcome({
      ...example,
      heroImage: { ...example.heroImage!, alt: " " },
    })).rejects.toThrow();
    await expect(renderWelcome({ ...example, gamesUrl: "javascript:alert(1)" })).rejects.toThrow();
  });

  it("escapes personalization and alt text", async () => {
    const email = await renderWelcome({
      ...example,
      recipientName: "<script>alert(1)</script>",
      heroImage: { ...example.heroImage!, alt: 'Fans & friends watching "football".' },
    });
    expect(email.html).not.toContain("<script>alert(1)</script>");
    expect(email.html).toContain("&lt;script&gt;");
    expect(email.html).toContain("&amp; friends");
    expect(email.html).toContain("&quot;football&quot;");
  });

  it("includes and validates the marketing footer", async () => {
    const email = await renderWelcome(example);
    expect(email.text).toContain(example.mailingAddress);
    expect(email.text).toContain("Unsubscribe from Rally marketing emails");
    await expect(renderWelcome({ ...example, mailingAddress: " " })).rejects.toThrow();
    await expect(renderWelcome({ ...example, unsubscribeUrl: "javascript:alert(1)" })).rejects.toThrow();
  });
});
