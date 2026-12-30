import { WelcomeEmail, type WelcomeEmailProps } from "../templates/WelcomeEmail";

export const welcomeExample: WelcomeEmailProps = {
  recipientName: "Jordan",
  gamesUrl: "https://example.com/games",
  mailingAddress: "123 Example Street, Sample City (demo)",
  unsubscribeUrl: "https://example.com/unsubscribe",
  heroImage: {
    // The showcase build publishes this file to dist/assets.
    url: "https://matthewmorena.github.io/rally-email-templates/assets/welcome-hero.jpg",
    alt: "Fans watching football together in a neighborhood pub.",
  },
};

export default function WelcomePreview() {
  return <WelcomeEmail {...welcomeExample} />;
}
