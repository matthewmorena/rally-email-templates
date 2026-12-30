import type { CSSProperties, ReactNode } from "react";

import { theme } from "../styles/theme";

interface ResponsiveGameGridProps {
  items: readonly { key: string; content: ReactNode }[];
}

// Classic desktop clients retain a two-column presentation table.
// Mobile clients that support media queries stack the cells in source order.
export const responsiveGameGridCss = `
  @media only screen and (max-width: 480px) {
    .rally-grid-cell {
      display: block !important;
      width: 100% !important;
      max-width: 100% !important;
    }
    .rally-grid-left, .rally-grid-right {
      padding-left: 0 !important;
      padding-right: 0 !important;
    }
  }
  .rally-grid, .rally-game-card {
    mso-table-lspace: 0pt;
    mso-table-rspace: 0pt;
  }
`;

export function ResponsiveGameGrid({ items }: ResponsiveGameGridProps) {
  const rows = Array.from(
    { length: Math.ceil(items.length / 2) },
    (_, index) => items.slice(index * 2, index * 2 + 2),
  );

  return (
    <table
      role="presentation"
      width="100%"
      cellPadding={0}
      cellSpacing={0}
      border={0}
      className="rally-grid"
      style={styles.grid}
    >
      <tbody>
        {rows.map((row) => (
          <tr key={row[0]!.key}>
            {row.map((item, index) => {
              const single = row.length === 1;
              return (
                <td
                  key={item.key}
                  className={`rally-grid-cell ${index === 0 ? "rally-grid-left" : "rally-grid-right"}`}
                  width={single ? "100%" : "50%"}
                  colSpan={single ? 2 : undefined}
                  valign="top"
                  style={{
                    ...styles.cell,
                    width: single ? "100%" : "50%",
                    paddingRight: !single && index === 0 ? "6px" : 0,
                    paddingLeft: !single && index === 1 ? "6px" : 0,
                  }}
                >
                  <table
                    role="presentation"
                    width="100%"
                    cellPadding={0}
                    cellSpacing={0}
                    border={0}
                    className="rally-game-card"
                    style={styles.card}
                    bgcolor={theme.colors.soft}
                  >
                    <tbody><tr><td style={styles.inner}>{item.content}</td></tr></tbody>
                  </table>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const styles = {
  grid: {
    tableLayout: "fixed",
    width: "100%",
  },
  cell: {
    boxSizing: "border-box",
    paddingBottom: "12px",
    verticalAlign: "top",
  },
  card: {
    backgroundColor: theme.colors.soft,
    border: `1px solid ${theme.colors.border}`,
    tableLayout: "fixed",
  },
  inner: {
    padding: "16px",
    overflowWrap: "break-word",
    wordWrap: "break-word",
  },
} satisfies Record<string, CSSProperties>;
