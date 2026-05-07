# Demo Developer Guide

This demo shows the basic React + Vite structure used in this repository.

## 1. Create a branch

Always create a branch before changing code.

```bash
git checkout main
git pull origin main
git checkout -b feature/update-demo-home
```

Use a clear branch name:

```text
feature/add-header
feature/update-reports-page
fix/settings-layout
```

## 2. Run the demo locally

Go to the demo app folder:

```bash
cd demo/react-vite-sample
```

Install dependencies:

```bash
npm install
```

Start local development:

```bash
npm run dev
```

Open the browser URL shown by Vite, usually:

```text
http://localhost:5173/
```

## 3. Understand the folder structure

```text
demo/react-vite-sample/
  index.html
  package.json
  vite.config.js
  src/
    main.jsx
    App.jsx
    styles.css
    pages/
      HomePage.jsx
      ReportsPage.jsx
      SettingsPage.jsx
    components/
      HomeSummary.jsx
      ReportsList.jsx
      SettingsPanel.jsx
```

Main flow:

```text
index.html -> src/main.jsx -> src/App.jsx -> page -> component
```

## 4. Create a component

Create a file inside:

```text
src/components/
```

Example:

```jsx
export default function WelcomeCard() {
  return (
    <article className="info-card">
      <span className="info-label">Welcome</span>
      <strong>Hello developer</strong>
      <p>This is a reusable component.</p>
    </article>
  );
}
```

Save it as:

```text
src/components/WelcomeCard.jsx
```

## 5. Connect a component to a page

Open a page file, for example:

```text
src/pages/HomePage.jsx
```

Import the component:

```jsx
import WelcomeCard from '../components/WelcomeCard.jsx';
```

Use it inside the page:

```jsx
export default function HomePage() {
  return (
    <section className="page-section">
      <h2>Home</h2>
      <WelcomeCard />
    </section>
  );
}
```

## 6. Add a new page

Create a page file:

```text
src/pages/AboutPage.jsx
```

Example:

```jsx
export default function AboutPage() {
  return (
    <section className="page-section">
      <h2>About</h2>
      <p>This is the about page.</p>
    </section>
  );
}
```

Open:

```text
src/App.jsx
```

Import the page:

```jsx
import AboutPage from './pages/AboutPage.jsx';
```

Add it to the `pages` array:

```jsx
const pages = [
  { id: 'home', label: 'Home', component: HomePage },
  { id: 'reports', label: 'Reports', component: ReportsPage },
  { id: 'settings', label: 'Settings', component: SettingsPage },
  { id: 'about', label: 'About', component: AboutPage }
];
```

The navigation button appears automatically.

## 7. Test before pushing

Run the app locally:

```bash
npm run dev
```

Check the production build:

```bash
npm run build
```

Optional preview:

```bash
npm run preview
```

## 8. Commit and push

Go back to the repository root:

```bash
cd ../..
```

Check changed files:

```bash
git status
```

Stage the demo changes:

```bash
git add demo/react-vite-sample
```

Commit:

```bash
git commit -m "Update demo components"
```

Push the branch:

```bash
git push origin feature/update-demo-home
```

Then create a pull request in Azure DevOps.

## 9. After pull request merge

When the branch is merged into `main`, the demo pipeline can deploy to:

```text
https://applabhtml.z6.web.core.windows.net/projects/QFZ-sharepoint-frontend/demo/
```

## 10. Real project note

The real project should use the root app files and deploy to:

```text
https://applabhtml.z6.web.core.windows.net/projects/QFZ-sharepoint-frontend/
```

Do not mix demo changes with real project changes in the same commit unless the
change intentionally affects both.
