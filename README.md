# Abeeek

Personal homepage of Ahmad Hasby Bik.

Built with Next.js 16 (App Router), React 19, Chakra UI 3, Motion and Three.js.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
npm run lint
```

- Profile, experience, certifications and skills: `lib/profile.js`
- Social links: `lib/site.js`
- Projects: `lib/projects.js` (shown on `/works`)
- Games: `lib/games.js` (shown on `/games`), components in `components/games/`
- Theme ("royal storybook": rose pink `#F5A8BC` from the knight-cat picture, ink outlines, emerald/gold/dragon-red accents, Fraunces + Geist): `lib/theme.js`, `app/globals.css`
- 3D knight cat with crown and sword + flying red dragon on a floating island (built in code with Three.js, no model file): `lib/knight-cat-scene.js`, mounted by `components/knight-scene.js`
- Site icon / social image: `public/knight-cat-icon.png`, `public/knight-cat.jpg`
- Avatar: `public/images/abik-avatar.jpg` (square crop of `abik.jpeg`)
