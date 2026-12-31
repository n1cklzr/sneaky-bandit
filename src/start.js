// Shows the logo at once, asks the website for the saved game, then starts the game itself.
import { LOGO, LOGO_CSS } from './logo.js'; import { Platform } from './platform.js'; import { gate } from './lock.js'; import { CODE } from './lock-code.js';
const css = document.createElement('style'); css.textContent = LOGO_CSS; document.head.append(css); document.getElementById('load').innerHTML = LOGO;
Platform.init().then(() => gate(__DEV__ ? window.__lock : __LOCKED__ ? CODE : '')).then(() => import('./main.js'));
