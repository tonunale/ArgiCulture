# AgriCulture — Project 6 (React)

React conversion of AgriCulture with Firebase Authentication, Firestore region data, and Contact Us uploads.

## Requirements covered

- Client-side routing (`react-router-dom`) — Home, Explore, Region, Crop, Staples, Contact
- Auth: sign up, sign in, sign out, change password (Firebase Auth)
- Protected pages — only Home is public until signed in
- Firestore region/crop load (with embedded seed fallback)
- Contact Us form writes to `contactMessages` with confirmation id
- Loading spinner + React-state error messages (no `alert()`)
- Responsive Project 5 styling preserved

## Local development

```bash
npm install
npm run dev
```

Open the app at `http://localhost:5173/10/` (Vite `base` is `/10/` for GitHub Pages).

## Production build

```bash
npm run build
```

Copy everything inside `dist/` into your GitHub Pages repo under folder `10/`.  
Also copy `dist/index.html` to `10/404.html` so deep links work on GitHub Pages.

## Submission notes

1. Push this React source repo (exclude `node_modules`).
2. Host the `dist` build under `https://tonunale.github.io/10/`.
3. Keep the portfolio root `index.html` link to Project 6 (already added in the local `EDDIE/index.html` as `10/index.html`).
4. Blackboard comments: GitHub.io URL + React source repo URL.
