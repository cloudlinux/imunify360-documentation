import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const docsDir = path.join(repoRoot, "docs");
const distDir = path.join(docsDir, ".vuepress", "dist");
const documentsPath = path.join(
  docsDir,
  ".vuepress",
  "config-client",
  "documents.ts"
);
const sidebarPath = path.join(
  docsDir,
  ".vuepress",
  "config-client",
  "sidebar.ts"
);

const baseUrl = "https://docs.imunify360.com";
const siteTitle = "Imunify360 Documentation";
const siteSummary =
  "Imunify360 is a security solution for Linux web servers based on machine learning technology. It provides advanced firewall, intrusion detection, malware scanning, patch management, and proactive defense against zero-day attacks.";
const siteDetails = [
  "This site also documents ImunifyAV, a malware scanner that installs without a license key, and ImunifyAV+, its paid edition. Both run on servers with cPanel, Plesk, DirectAdmin, a custom control panel, or no control panel.",
];

// Short factual notes appended to a page's link, keyed by sidebar route.
const linkNotes = {
  "/control_panel_integration/":
    "integration.conf and the panel_info, users, domains and admins scripts that connect Imunify360 and ImunifyAV to a custom control panel or a server without a panel",
  "/control_panel_integration/cp_integrator_skill":
    "using the cp-integrator agent skill to build the generic panel integration for a control panel",
  "/imunifyav/stand_alone_mode/":
    "every ImunifyAV integration.conf option and script format, for custom control panels and servers without a panel",
  "/imunifyav/custom_or_no_panel/":
    "install, first scan and JSON results for ImunifyAV on a custom control panel or a server without a panel",
};

// Resources outside this site, listed in their own llms.txt section.
const externalLinks = {
  title: "Integration resources",
  links: [
    {
      title: "imunify360-cp-integrator",
      url: "https://github.com/cloudlinux/imunify360-cp-integrator",
      note: "source of the cp-integrator agent skill, which builds the generic panel integration (integration.conf and the integration scripts) for a control panel on a test server",
    },
  ],
};

const normalizeRouteKey = (route) => (route.endsWith("/") ? route : `${route}/`);

const parseExportDefault = (content) => {
  const withoutExport = content.replace(/^\s*export\s+default\s+/m, "").trim();
  const withoutSemicolon = withoutExport.replace(/;?\s*$/, "");
  return new Function(`return (${withoutSemicolon})`)();
};

// A sidebar route without a trailing slash, such as
// "/control_panel_integration/cp_integrator_skill", names a page file
// (cp_integrator_skill.md), not a directory with a README.md.
const isPageFileRoute = (route) =>
  route.endsWith(".md") || !route.endsWith("/");

const withMdExtension = (route) =>
  route.endsWith(".md") ? route : `${route}.md`;

const routeToDocPath = (route) => {
  if (isPageFileRoute(route)) {
    return path.join(docsDir, withMdExtension(route).replace(/^\//, ""));
  }
  const withSlash = route.endsWith("/") ? route : `${route}/`;
  return path.join(docsDir, withSlash.replace(/^\//, ""), "README.md");
};

const routeToMdUrl = (route) => {
  if (isPageFileRoute(route)) {
    return `${baseUrl}${withMdExtension(route)}`;
  }
  const withSlash = route.endsWith("/") ? route : `${route}/`;
  return `${baseUrl}${withSlash}index.md`;
};

const routeToDistMarkdownPath = (route) => {
  if (isPageFileRoute(route)) {
    return path.join(distDir, withMdExtension(route).replace(/^\//, ""));
  }
  const withSlash = route.endsWith("/") ? route : `${route}/`;
  return path.join(distDir, withSlash.replace(/^\//, ""), "index.md");
};

const getMarkdownTitle = async (filePath) => {
  const content = await fs.readFile(filePath, "utf8");
  const lines = content.split(/\r?\n/);
  let startIndex = 0;
  if (lines[0] === "---") {
    const endIndex = lines.findIndex((line, i) => i > 0 && line === "---");
    if (endIndex !== -1) {
      // A frontmatter title is the full page title; the first heading may be a
      // shorter in-page one.
      const titleLine = lines
        .slice(1, endIndex)
        .find((line) => /^title:\s*/.test(line));
      if (titleLine) {
        return titleLine
          .replace(/^title:\s*/, "")
          .trim()
          .replace(/^['"]|['"]$/g, "");
      }
      startIndex = endIndex + 1;
    }
  }
  for (let i = startIndex; i < lines.length; i += 1) {
    const line = lines[i].trim();
    if (line.startsWith("# ")) {
      return line.replace(/^#\s+/, "").trim();
    }
  }
  return path.basename(filePath, path.extname(filePath));
};

const sanitizeMarkdownTitle = (title) => {
  const hasHtml = /<[^>]+>/.test(title);
  let normalized = title.replace(/<[^>]*>/g, " ");
  normalized = normalized.replace(/\s+/g, " ").trim();
  if (hasHtml && /\bdeprecated\b/i.test(normalized)) {
    normalized = normalized.replace(/\bdeprecated\b/gi, "[DEPRECATED]");
    normalized = normalized.replace(/\s*\[DEPRECATED\]\s*/g, " [DEPRECATED] ");
    normalized = normalized.replace(/\s+/g, " ").trim();
  }
  return normalized;
};

const stripFrontmatter = (content) => {
  const lines = content.split(/\r?\n/);
  if (lines[0] !== "---") {
    return content;
  }
  const endIndex = lines.findIndex((line, i) => i > 0 && line === "---");
  if (endIndex === -1) {
    return content;
  }
  return lines.slice(endIndex + 1).join("\n").trimStart();
};

const readMarkdownContent = async (filePath) => {
  const content = await fs.readFile(filePath, "utf8");
  return stripFrontmatter(content);
};

const writeMarkdownCopy = async (filePath, route) => {
  const outputPath = routeToDistMarkdownPath(route);
  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  const content = await fs.readFile(filePath, "utf8");
  await fs.writeFile(outputPath, content);
};

const buildLlmsTxt = async () => {
  const [documentsRaw, sidebarRaw] = await Promise.all([
    fs.readFile(documentsPath, "utf8"),
    fs.readFile(sidebarPath, "utf8"),
  ]);
  const documents = parseExportDefault(documentsRaw);
  const sidebar = parseExportDefault(sidebarRaw);
  const normalizedSidebar = new Map(
    Object.entries(sidebar).map(([key, value]) => [
      normalizeRouteKey(key),
      value,
    ])
  );

  const header = [`# ${siteTitle}`, "", `> ${siteSummary}`, ""];
  for (const paragraph of siteDetails) {
    header.push(paragraph, "");
  }
  const lines = [...header];
  const fullLines = [...header];

  for (const doc of documents) {
    const heading = doc.title;
    const docRoute = normalizeRouteKey(doc.link);
    const sidebarEntry = normalizedSidebar.get(docRoute) || [];
    // A sidebar child is either a route string, or a ["route", "Sidebar label"]
    // pair used to give the sidebar a shorter label than the page title.
    const sidebarRoutes = sidebarEntry
      .flatMap((entry) => entry.children || [])
      .map((child) => (Array.isArray(child) ? child[0] : child));

    const orderedRoutes = sidebarRoutes;

    lines.push(`## ${heading}`, "");
    fullLines.push(`## ${heading}`, "");

    for (const route of orderedRoutes) {
      const docPath = routeToDocPath(route);
      try {
        await fs.access(docPath);
      } catch {
        continue;
      }
      await writeMarkdownCopy(docPath, route);
      const rawTitle = await getMarkdownTitle(docPath);
      const title = sanitizeMarkdownTitle(rawTitle);
      const note = linkNotes[route];
      lines.push(
        `- [${title}](${routeToMdUrl(route)})${note ? `: ${note}` : ""}`
      );

      const content = await readMarkdownContent(docPath);
      fullLines.push(`### ${title}`, "", content.trimEnd(), "");
    }

    lines.push("");
    fullLines.push("");
  }

  lines.push(`## ${externalLinks.title}`, "");
  fullLines.push(`## ${externalLinks.title}`, "");
  for (const link of externalLinks.links) {
    const entry = `- [${link.title}](${link.url}): ${link.note}`;
    lines.push(entry);
    fullLines.push(entry);
  }
  lines.push("");
  fullLines.push("");

  const outputPath = path.join(distDir, "llms.txt");
  lines.push(
    "---",
    "",
    `For more comprehensive documentation, see [llms-full.txt](${baseUrl}/llms-full.txt)`
  );
  await fs.writeFile(outputPath, lines.join("\n").trimEnd() + "\n");

  const fullOutputPath = path.join(distDir, "llms-full.txt");
  await fs.writeFile(fullOutputPath, fullLines.join("\n").trimEnd() + "\n");
};

buildLlmsTxt().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
