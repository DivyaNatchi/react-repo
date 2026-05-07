import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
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

function fail(message) {
  console.error(message);
  process.exit(1);
}

if (!rawName) {
  fail('Usage: npm run create:component ComponentName');
}

const componentName = toPascalCase(rawName);

if (!componentName) {
  fail('Component name must contain letters or numbers.');
}

const componentsDir = path.join(process.cwd(), 'src', 'components');
const filePath = path.join(componentsDir, `${componentName}.jsx`);

if (existsSync(filePath)) {
  fail(`Component already exists: src/components/${componentName}.jsx`);
}

mkdirSync(componentsDir, { recursive: true });

writeFileSync(
  filePath,
  `export default function ${componentName}() {
  return (
    <section className="page-section">
      <h2>${componentName}</h2>
      <p>Update this component with real content.</p>
    </section>
  );
}
`,
  'utf8'
);

console.log(`Created src/components/${componentName}.jsx`);
