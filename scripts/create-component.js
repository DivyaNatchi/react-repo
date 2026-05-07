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
const componentDir = path.join(componentsDir, componentName);
const filePath = path.join(componentDir, 'index.jsx');
const stylePath = path.join(componentDir, 'styles.scss');

if (existsSync(componentDir)) {
  fail(`Component folder already exists: src/components/${componentName}`);
}

mkdirSync(componentDir, { recursive: true });

writeFileSync(
  filePath,
  `import './styles.scss';

export default function ${componentName}() {
  return (
    <section className="${componentName}">
      <h2>${componentName}</h2>
      <p>Update this component with real content.</p>
    </section>
  );
}
`,
  'utf8'
);

writeFileSync(
  stylePath,
  `.${componentName} {
  border: 1px solid var(--app-border);
  border-radius: 8px;
  padding: 16px;
  background: var(--app-soft-bg);
}
`,
  'utf8'
);

console.log(`Created src/components/${componentName}/index.jsx`);
console.log(`Created src/components/${componentName}/styles.scss`);
