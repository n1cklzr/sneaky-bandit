// node build.mjs        -> finished game in docs/ (that folder is the website, and what you'd zip for CrazyGames)
// node build.mjs dev    -> same with test hooks, in .dev/
import { build } from 'esbuild'; import { cpSync, mkdirSync, copyFileSync } from 'fs';
const dev = process.argv[2] === 'dev', out = dev ? '.dev' : 'docs'; mkdirSync(out, { recursive: true });
await build({ entryPoints: ['src/main.js'], bundle: true, minify: !dev, format: 'iife', target: 'es2020', outfile: out + '/game.js', loader: { '.webp': 'dataurl' }, define: { __DEV__: String(dev) }, legalComments: 'none' });
copyFileSync('src/index.html', out + '/index.html'); const f = 'node_modules/@fontsource/'; copyFileSync(f + 'lilita-one/files/lilita-one-latin-400-normal.woff2', out + '/lilita.woff2'); copyFileSync(f + 'baloo-2/files/baloo-2-latin-700-normal.woff2', out + '/baloo.woff2');
