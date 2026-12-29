import { Heading, Text } from "react-email";

import { EmailButton } from "../components/EmailButton";
import { EmailLayout } from "../components/EmailLayout";
import { theme } from "../styles/theme";

export default function FoundationPreview() {
  return (
    <EmailLayout
      preview="A preview of the Rally email foundation."
      footerNote="This is a sample email for development purposes."
    >
      <Heading
        as="h1"
        style={{
          fontFamily: theme.typography.display,
          fontSize: "36px",
          fontWeight: 500,
          lineHeight: "40px",
          margin: "0 0 16px",
        }}
      >
        A game is better with company.
      </Heading>

      <Text
        style={{
          fontSize: "16px",
          lineHeight: "26px",
          margin: "0 0 24px",
        }}
      >
        Find places showing your game, connect with other
        fans, and watch together.
      </Text>

      <EmailButton href="https://example.com">
        Explore Rally
      </EmailButton>
    </EmailLayout>
  );
}