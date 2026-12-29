import type { CSSProperties } from "react";
import { Button } from "react-email";

import { theme } from "../styles/theme";
import { requireHttpsUrl } from "../utils/urls";

interface EmailButtonProps {
  href: string;
  children: string;
}

export function EmailButton({
  href,
  children,
}: EmailButtonProps) {
  const url = new URL(href);

  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password
  ) {
    throw new Error(
      "Email buttons require a valid HTTPS URL."
    );
  }

  return (
    <Button
      href={requireHttpsUrl(href)}
      style={buttonStyle}
    >
      {children}
    </Button>
  );
}

const buttonStyle: CSSProperties = {
  backgroundColor: theme.colors.accent,
  color: theme.colors.onAccent,
  borderRadius: `${theme.layout.borderRadius}px`,
  fontFamily: theme.typography.sans,
  fontSize: "16px",
  fontWeight: 700,
  lineHeight: "24px",
  padding: "12px 24px",
  textDecoration: "none",
  textAlign: "center",
};