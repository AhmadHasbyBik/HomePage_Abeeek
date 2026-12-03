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
- Theme ("disco cat": pink `#F5B8C0` from the site icon + lilac/aqua accents): `lib/theme.js`, `app/globals.css`
- 3D voxel cat (built in code with Three.js, no model file): `lib/voxel-cat-scene.js`
- Avatar: `public/images/abik-avatar.jpg` (square crop of `abik.jpeg`)
