import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const rawName = process.argv[2];

function toPascalCase(value) {
  return value
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

function toLabel(value) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function toId(value) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

if (!rawName) {
  fail('Usage: npm run create:page PageName');
}

const baseName = toPascalCase(rawName).replace(/Page$/i, '');

if (!baseName) {
  fail('Page name must contain letters or numbers.');
}

const pageName = `${baseName}Page`;
const pageLabel = toLabel(baseName);
const pageId = toId(baseName);
const pagesDir = path.join(process.cwd(), 'src', 'pages');
const pagePath = path.join(pagesDir, `${pageName}.jsx`);
const stylePath = path.join(pagesDir, `${pageName}.scss`);
const appPath = path.join(process.cwd(), 'src', 'App.jsx');

if (existsSync(pagePath)) {
  fail(`Page already exists: src/pages/${pageName}.jsx`);
}

if (existsSync(stylePath)) {
  fail(`Page stylesheet already exists: src/pages/${pageName}.scss`);
}

if (!existsSync(appPath)) {
  fail('Cannot find src/App.jsx to connect the page.');
}

mkdirSync(pagesDir, { recursive: true });

writeFileSync(
  pagePath,
  `import './${pageName}.scss';

export default function ${pageName}() {
  return (
    <section className="page-section ${pageId}-page">
      <h2>${pageLabel}</h2>
      <p>Update this page with real content.</p>
    </section>
  );
}
`,
  'utf8'
);

writeFileSync(
  stylePath,
  `@layer components {
  .${pageId}-page {
    // Add ${pageLabel} page-specific styles here.
  }
}
`,
  'utf8'
);

const importLine = `import ${pageName} from './pages/${pageName}.jsx';`;
const pageEntry = `  { id: '${pageId}', label: '${pageLabel}', component: ${pageName} }`;
let appSource = readFileSync(appPath, 'utf8');

if (!appSource.includes(importLine)) {
  const lastImportMatch = [...appSource.matchAll(/^import .+;$/gm)].at(-1);

  if (!lastImportMatch) {
    fail('Could not find imports in src/App.jsx.');
  }

  const insertAt = lastImportMatch.index + lastImportMatch[0].length;
  appSource = `${appSource.slice(0, insertAt)}\n${importLine}${appSource.slice(insertAt)}`;
}

if (!appSource.includes(pageEntry)) {
  appSource = appSource.replace(
    /(const pages = \[\n)([\s\S]*?)(\n\];)/,
    (match, start, entries, end) => {
      const trimmedEntries = entries.trimEnd();
      const separator = trimmedEntries.endsWith(',') ? '\n' : ',\n';
      return `${start}${trimmedEntries}${separator}${pageEntry}${end}`;
    }
  );
}

writeFileSync(appPath, appSource, 'utf8');

console.log(`Created src/pages/${pageName}.jsx`);
console.log(`Created src/pages/${pageName}.scss`);
console.log(`Connected ${pageName} in src/App.jsx`);
