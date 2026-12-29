import type { CSSProperties } from "react";
import { Link, Text } from "react-email";

import { theme } from "../styles/theme";
import { requireHttpsUrl } from "../utils/urls";

interface MarketingFooterProps {
  mailingAddress: string;
  unsubscribeUrl: string;
}

export function MarketingFooter({
  mailingAddress,
  unsubscribeUrl,
}: MarketingFooterProps) {
  if (!mailingAddress.trim()) {
    throw new Error("A mailing address is required.");
  }

  return (
    <>
      <Text style={styles.address}>
        {mailingAddress}
      </Text>

      <Link
        href={requireHttpsUrl(unsubscribeUrl)}
        style={styles.unsubscribe}
      >
        Unsubscribe from Rally marketing emails
      </Link>
    </>
  );
}

const styles = {
  address: {
    color: theme.colors.mutedForeground,
    fontSize: "13px",
    lineHeight: "20px",
    margin: "12px 0 8px",
  },
  unsubscribe: {
    color: theme.colors.mutedForeground,
    fontSize: "13px",
    lineHeight: "20px",
    textDecoration: "underline",
  },
} satisfies Record<string, CSSProperties>;