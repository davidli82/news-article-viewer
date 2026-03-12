# The Daily Brief — News Article Viewer

A responsive single-page application built with React and React Router that lets users browse and read news articles.

## Features

- Article list with titles and summaries
- Article detail page with full content and publication date
- Search/filter articles by title
- Friendly empty state when no articles match or none exist
- Fully responsive layout (desktop and mobile)
- Client-side routing with React Router v5

## Tech Stack

- React 17
- React Router DOM 5
- Vite 2 (dev server & build tool)

## Getting Started

### Prerequisites

- Node.js 14+ and npm

### Installation & Running

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm run serve
```

## Project Structure

```
src/
  articles.js          # Static article data
  main.jsx             # App entry point
  App.jsx              # Root component with routes
  styles.css           # Global styles
  components/
    ArticleList.jsx    # List view with search
    ArticleDetail.jsx  # Detail view for a single article
index.html             # HTML entry point
```

## Trade-offs & Notes

- **Static data**: Articles are hardcoded in `articles.js`. In a real app this would be replaced with an API call using `useEffect`.
- **No external UI library**: Styles are hand-written CSS to keep dependencies minimal and load times fast.
- **Search is client-side**: Filtering happens in-memory since the dataset is small and static.
- **React Router v5**: Used as specified in the starter `package.json`. Migration to v6 would replace `<Switch>` with `<Routes>` and `<Route render>` with `<Route element>`.

## What I'd improve with more time

- Add pagination for large article sets
- Add unit tests with Jest + React Testing Library
- Animate route transitions
- Add a loading skeleton for perceived performance
- Store last-read article in localStorage