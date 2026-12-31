// node build.mjs        -> finished game in docs/ (that folder is the website)
// node build.mjs crazy  -> the version for CrazyGames (same game plus their SDK): crazygames/raccoon-overload.zip
// node build.mjs dev    -> the website version with test hooks, in .dev/
import { build } from 'esbuild'; import { mkdirSync, copyFileSync, readFileSync, writeFileSync, rmSync } from 'fs'; import { execFileSync } from 'child_process';
const mode = process.argv[2] || '', dev = mode === 'dev', crazy = mode === 'crazy', out = dev ? '.dev' : crazy ? '.crazy' : 'docs'; mkdirSync(out, { recursive: true });
await build({ entryPoints: crazy ? { game: 'src/start.js' } : { game: 'src/start.js', admin: 'src/admin.js' }, bundle: true, minify: !dev, format: 'iife', target: 'es2020', outdir: out, loader: { '.webp': 'dataurl' }, define: { __DEV__: String(dev), __LOCKED__: String(!crazy) }, legalComments: 'none' });
const page = readFileSync('src/index.html', 'utf8'), f = 'node_modules/@fontsource/';
writeFileSync(out + '/index.html', crazy ? page.replace('<link rel="manifest" href="manifest.webmanifest">', '').replace('<style>', '<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>\n<style>') : page);
copyFileSync('src/icon.png', out + '/icon.png'); copyFileSync('src/icon-touch.png', out + '/icon-touch.png'); copyFileSync(f + 'lilita-one/files/lilita-one-latin-400-normal.woff2', out + '/lilita.woff2'); copyFileSync(f + 'baloo-2/files/baloo-2-latin-700-normal.woff2', out + '/baloo.woff2');
writeFileSync(out + '/licenses.txt', [['three.js (3D engine)', 'node_modules/three/LICENSE'], ['PeerJS (connects friends)', 'node_modules/peerjs/LICENSE'], ['Lilita One (font)', f + 'lilita-one/LICENSE'], ['Baloo 2 (font)', f + 'baloo-2/LICENSE']].map(([n, p]) => `===== ${n} =====\n\n${readFileSync(p, 'utf8')}`).join('\n\n'));
// lets phones install the website as an app (not needed on CrazyGames)
if (!crazy) for (const n of ['manifest.webmanifest', 'icon-512.png', 'icon-mask.png']) copyFileSync('src/' + n, out + '/' + n);
if (!crazy) copyFileSync('src/admin.html', out + '/admin.html'); // makes the lock code for "password to play" (src/lock-code.js)
// The website is served from the top folder, so put a start page there that uses the files in docs/.
if (!mode) { writeFileSync('index.html', page.replace('<head>', '<head>\n<base href="docs/">')); writeFileSync('admin.html', readFileSync('src/admin.html', 'utf8').replace('<head>', '<head>\n<base href="docs/">')); writeFileSync('.nojekyll', ''); }
if (crazy) { mkdirSync('crazygames', { recursive: true }); rmSync('crazygames/raccoon-overload.zip', { force: true }); execFileSync('zip', ['-q', '-r', '-X', '../crazygames/raccoon-overload.zip', '.'], { cwd: out }); }
