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

function toKebabCase(value) {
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
  fail('Usage: npm run create:component ComponentName');
}

const componentName = toPascalCase(rawName);
const className = toKebabCase(componentName);

if (!componentName) {
  fail('Component name must contain letters or numbers.');
}

const componentsDir = path.join(process.cwd(), 'src', 'components');
const componentDir = path.join(componentsDir, componentName);
const scssName = `${className}.scss`;
const filePath = path.join(componentDir, 'index.jsx');
const stylePath = path.join(componentDir, scssName);

if (existsSync(componentDir)) {
  fail(`Component folder already exists: src/components/${componentName}`);
}

mkdirSync(componentDir, { recursive: true });

writeFileSync(
  filePath,
  `import './${className}.scss';

export default function ${componentName}() {
  return (
    <section className="${className}">
      <h2 className="${className}__title">${componentName}</h2>
      <p className="${className}__text">Update this component with real content.</p>
    </section>
  );
}
`,
  'utf8'
);

writeFileSync(
  stylePath,
  `@layer components {
  .${className} {
    border: 1px solid var(--app-border);
    border-radius: 8px;
    padding: 16px;
    background: var(--app-soft-bg);

    &__title {
      margin-bottom: 8px;
    }

    &__text {
      margin-bottom: 0;
    }
  }
}
`,
  'utf8'
);

console.log(`Created src/components/${componentName}/index.jsx`);
console.log(`Created src/components/${componentName}/${scssName}`);
