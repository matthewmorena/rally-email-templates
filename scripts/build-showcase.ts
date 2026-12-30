import {
  copyFile,
  cp,
  mkdir,
  readFile,
  writeFile,
} from "node:fs/promises";
import path from "node:path";

interface EmailManifestEntry {
  id: string;
  title: string;
  category: string;
  description: string;
  source: string;
  supportingSources?: { title: string; source: string }[];
  subject: string;
  html: string;
  text: string;
}

const outputDirectory = path.resolve("dist");
const emailsDirectory = path.join(outputDirectory, "emails");
const sourceDirectory = path.join(outputDirectory, "source");

const manifest: EmailManifestEntry[] = JSON.parse(
  await readFile(
    path.join(emailsDirectory, "manifest.json"),
    "utf8",
  ),
);

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

await mkdir(sourceDirectory, { recursive: true });

const sections: string[] = [];

for (const entry of manifest) {
  const sourceFile = `${entry.id}.tsx.txt`;
  const htmlSourceFile = `${entry.id}.html.txt`;

  await copyFile(
    entry.source,
    path.join(sourceDirectory, sourceFile),
  );

  await copyFile(
    path.join(emailsDirectory, entry.html),
    path.join(sourceDirectory, htmlSourceFile),
  );

  const supportingLinks: string[] = [];

  for (const supporting of entry.supportingSources ?? []) {
    const fileName = `${entry.id}-${path.basename(supporting.source)}.txt`;
    await copyFile(supporting.source, path.join(sourceDirectory, fileName));
    supportingLinks.push(
      `<a href="source/${escapeHtml(fileName)}">${escapeHtml(supporting.title)}</a>`,
    );
  }

  sections.push(`
    <article class="template">
      <div class="template-info">
        <p class="category">${escapeHtml(entry.category)}</p>

        <h2>${escapeHtml(entry.title)}</h2>

        <p>${escapeHtml(entry.description)}</p>

        <dl>
          <dt>Subject line</dt>
          <dd>${escapeHtml(entry.subject)}</dd>
        </dl>

        <nav class="source-links" aria-label="Email resources">
          <a href="emails/${escapeHtml(entry.html)}">
            Open rendered email
          </a>
          <a href="source/${escapeHtml(htmlSourceFile)}">
            HTML source
          </a>
          <a href="emails/${escapeHtml(entry.text)}">
            Plain text
          </a>
          <a href="source/${escapeHtml(sourceFile)}">
            TSX source
          </a>
          ${supportingLinks.join("\n")}
        </nav>
      </div>

      <div class="preview">
        <div class="preview-controls"
             role="group"
             aria-label="Preview width">
          <button type="button"
                  data-width="desktop"
                  aria-pressed="true">
            Desktop
          </button>

          <button type="button"
                  data-width="mobile"
                  aria-pressed="false">
            Mobile
          </button>
        </div>

        <div class="preview-frame">
          <iframe
            src="emails/${escapeHtml(entry.html)}"
            title="${escapeHtml(entry.title)} preview"
            sandbox="allow-same-origin"
            tabindex="-1"
          ></iframe>
        </div>
      </div>
    </article>
  `);
}

const repository = process.env.GITHUB_REPOSITORY;

const repositoryLink = repository
  ? `<a href="https://github.com/${escapeHtml(repository)}">
       View repository
     </a>`
  : "";

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Rally Email Templates</title>
  <link rel="stylesheet" href="styles.css">
  <script src="preview.js" defer></script>
</head>
<body>
  <header class="site-header">
    <div class="shell header-inner">
      <span class="brandmark">Rally<span>.</span></span>
      ${repositoryLink}
    </div>
  </header>

  <main class="shell">
    <section class="intro">
      <p class="category">Email development</p>
      <h1>Emails for bringing fans together.</h1>
      <p>
        Marketing and transactional email templates for Rally,
        built with React Email and TypeScript.
        All examples use fictional data.
      </p>
      <p class="muted">
        Embedded previews are non-interactive.
        Browser previews do not represent live email-client testing.
      </p>
    </section>

    ${sections.join("\n")}
  </main>
</body>
</html>`;

await Promise.all([
  writeFile(
    path.join(outputDirectory, "index.html"),
    html,
    "utf8",
  ),
  copyFile("site/styles.css", path.join(outputDirectory, "styles.css")),
  copyFile("site/preview.js", path.join(outputDirectory, "preview.js")),
  cp("site/assets", path.join(outputDirectory, "assets"), { recursive: true }),
]);

console.log("Showcase built successfully.");