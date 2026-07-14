# Focus Lab

Focus Lab is a browser-based suite of four casual concentration mini games: Memory Reactor, Pattern Scanner, Signal Control, and Focus Radar. It is built as a React, TypeScript, and Vite single-page app.

## Important notice

Focus Lab is not a medical, diagnostic, or therapeutic service. It does not test for ADHD or any other condition. Scores, timing, and summaries are game feedback only and do not evaluate cognitive ability or health status.

## Games

- Memory Reactor: repeat a glowing pad sequence.
- Pattern Scanner: match hidden symbol cards.
- Signal Control: respond to go signals and hold on stop signals.
- Focus Radar: find target markers among distractors.

Each game supports Easy, Normal, and Hard modes. Selected difficulty and best local score are stored in `localStorage`; no personal data is collected.

## Site content

The site includes original guide pages for each game, an About page, Privacy Policy, Terms of Use, and Contact page. These pages are intended to make the site easier to review and navigate while keeping the content aligned with the actual service.

## Local development

```bash
npm install
npm run dev
```

## Test and build

```bash
npm run lint
npm run test -- --run
npm run build
```

## Production build

```bash
npm run build
```

The production output is written to `dist/`.

## Cloudflare Pages deployment

Use these settings in Cloudflare Pages:

- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: repository root

The file `public/_redirects` contains `/* /index.html 200`, so direct SPA routes such as `/focus-radar` work after refresh.

If the deployed page is blank, first confirm Cloudflare is serving `dist` as the build output directory. Serving the repository root will load the source `index.html` without the compiled JavaScript bundle.

CLI deployment, if authenticated:

```bash
npm run build
npx wrangler pages deploy dist --project-name focus-lab
```

For Cloudflare Workers Static Assets, `wrangler.jsonc` points to `./dist` and uses single-page application fallback.

## Project structure

```text
src/
  app/                 App shell and routing
  components/          Shared game frame and result panel
  games/               Testable game logic
  hooks/               Local storage hook
  pages/               Route pages
  styles/              Global responsive CSS
  test/                Vitest setup
```

## Accessibility

The app includes keyboard-accessible controls, visible focus states, text labels or ARIA labels for buttons, live status text for changing game state, color-plus-shape signal design, and reduced-motion handling.

## License and assets

No third-party image assets are used. Visual symbols are rendered with text and CSS.
