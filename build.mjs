// node build.mjs        -> finished game in docs/ (that folder is the website, and what you'd zip for CrazyGames)
// node build.mjs dev    -> same with test hooks, in .dev/
import { build } from 'esbuild'; import { mkdirSync, copyFileSync, readFileSync, writeFileSync } from 'fs';
const dev = process.argv[2] === 'dev', out = dev ? '.dev' : 'docs'; mkdirSync(out, { recursive: true });
await build({ entryPoints: ['src/main.js'], bundle: true, minify: !dev, format: 'iife', target: 'es2020', outfile: out + '/game.js', loader: { '.webp': 'dataurl' }, define: { __DEV__: String(dev) }, legalComments: 'none' });
copyFileSync('src/icon.png', out + '/icon.png'); copyFileSync('src/icon-touch.png', out + '/icon-touch.png'); copyFileSync('src/index.html', out + '/index.html'); const f = 'node_modules/@fontsource/'; copyFileSync(f + 'lilita-one/files/lilita-one-latin-400-normal.woff2', out + '/lilita.woff2'); copyFileSync(f + 'baloo-2/files/baloo-2-latin-700-normal.woff2', out + '/baloo.woff2');
// The website is served from the top folder, so put a start page there that uses the files in docs/.
if (!dev) { writeFileSync('index.html', readFileSync('src/index.html', 'utf8').replace('<head>', '<head>\n<base href="docs/">')); writeFileSync('.nojekyll', ''); }
