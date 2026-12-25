// Puts the road-sign font inside the app, so the game never needs the internet.
import { copyFileSync, existsSync } from 'node:fs';
for (const w of [600, 800]) {
  const from = `node_modules/@fontsource/overpass/files/overpass-latin-${w}-normal.woff2`;
  if (existsSync(from)) copyFileSync(from, `www/fonts/overpass-${w}.woff2`);
  else console.warn(`Font not found, the phone's own font is used instead: ${from}`);
}
