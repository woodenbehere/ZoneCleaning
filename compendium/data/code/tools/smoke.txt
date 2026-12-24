#!/usr/bin/env node
/* Smoke test: opens the built index.html in headless Chrome at the three phone widths (Samsung folded 344,
   iPhone 390, Samsung unfolded 884), in light and dark, creates a PIN if the app asks for one, checks the footer
   version, and walks through the app the way it's used. Fails on any script error.
   Usage:  node tools/smoke.mjs [--out=DIR]   (screenshots go to DIR, default smoke-out/)
   Needs Chrome (CHROME=/path/to/chrome to choose) and playwright-core. */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { ROOT, version } from './build.mjs';

const require = createRequire(import.meta.url);
let pw;
for (const p of ['playwright-core', 'playwright', '/opt/npm-tools/node_modules/playwright-core'])
  try {
    pw = require(p);
    break;
  } catch (e) {}
if (!pw) throw new Error('playwright-core not found: npm i --no-save playwright-core');
const CHROME =
  process.env.CHROME ||
  ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find(p => fs.existsSync(p));
const OUT = path.resolve(
  (process.argv.find(a => a.startsWith('--out=')) || '').slice(6) || path.join(ROOT, 'smoke-out')
);
fs.mkdirSync(OUT, { recursive: true });

/* a tiny static server for the repo, so the service worker and manifest load as they do on GitHub Pages */
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
  '.css': 'text/css',
};
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const f = p.endsWith('/') ? p + 'index.html' : p;
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL0 = `http://localhost:${server.address().port}/index.html`;

const browser = await pw.chromium.launch({ executablePath: CHROME });
const problems = [];
const want = 'v' + version();
let n = 0;
for (const width of [344, 390, 884])
  for (const scheme of ['light', 'dark']) {
    const tag = `${width}-${scheme}`;
    const ctx = await browser.newContext({
      viewport: { width, height: 900 },
      colorScheme: scheme,
      deviceScaleFactor: 1,
    });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    const pg = await ctx.newPage();
    pg.on('pageerror', e => problems.push(`${tag}: ${e.message}`));
    pg.on('console', m => {
      if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED|fonts\.g/.test(m.text()))
        problems.push(`${tag}: console: ${m.text()}`);
    });
    const step = async (what, fn) => {
      try {
        await fn();
      } catch (e) {
        problems.push(`${tag}: ${what}: ${e.message.split('\n')[0]}`);
      }
    };
    /* a full-page shot puts the fixed zone tabs at the end of the page, where they'd be after scrolling down */
    const shot = async (name, full) => {
      const st = full && (await pg.addStyleTag({ content: 'nav.tabs{position:static}' }));
      await pg.screenshot({ path: path.join(OUT, `${tag}-${name}.png`), fullPage: !!full });
      if (st) await st.evaluate(n => n.remove());
    };
    const tap = sel => pg.evaluate(s => document.querySelector(s).click(), sel);
    await pg.goto(URL0);
    await pg.waitForTimeout(300);

    const hasPin = await pg.evaluate(
      () => !!document.getElementById('keypad') && !document.getElementById('lockScreen')?.hidden
    );
    if (hasPin) await shot('0-pin');
    if (hasPin)
      await step('create a PIN', async () => {
        for (let k = 0; k < 2; k++) {
          for (const d of '1234') await tap(`#keypad [data-k="${d}"]`);
          await pg.waitForTimeout(300); // the app checks the PIN 140 ms after the fourth digit
        }
        await pg.waitForTimeout(300);
        if (!(await pg.evaluate(() => $('lockScreen').hidden))) throw new Error('still locked after creating a PIN');
      });
    await step('footer version', async () => {
      const v = await pg.evaluate(
        () => (document.getElementById('appVersion') || document.querySelector('footer') || document.body).textContent
      );
      if (!v.includes(want)) throw new Error(`the footer doesn't show ${want} (the version in sw.js)`);
    });
    await pg.waitForTimeout(hasPin ? 1800 : 300); // let any 'PIN saved' message fade
    await shot('1-home', true);

    /* ---- Zone Cleaning walk-through ---- */
    const num = sel => pg.evaluate(s => document.querySelector(s).textContent, sel);
    await step('check a daily chore', async () => {
      const before = await num('#dayNum');
      await tap('[data-leaf][data-freq="daily"]');
      const after = await num('#dayNum');
      if (parseInt(after) !== parseInt(before) + 1) throw new Error(`Today went ${before} -> ${after}`);
    });
    await step('the check survives a reload', async () => {
      await pg.reload();
      await pg.waitForTimeout(300);
      if (
        !(await pg.evaluate(() =>
          document.querySelector('[data-leaf][data-freq="daily"]').classList.contains('checked')
        ))
      )
        throw new Error('first chore is no longer checked');
    });
    await step('a group checks all its sub-chores', async () => {
      await tap('[data-tab="z2"]');
      await tap('[data-group][data-freq="weekly"]');
      const r = await pg.evaluate(() => document.querySelector('[data-group]').querySelector('.count').textContent);
      const [d, t] = r.split('/').map(Number);
      if (d !== t || !t) throw new Error(`group shows ${r}`);
    });
    await shot('2-bathroom', true);
    await step('finishing a list shows the done message', async () => {
      await tap('[data-tab="z1"]');
      await pg.evaluate(() => {
        for (const el of [...document.querySelectorAll('[data-leaf][data-freq="daily"]:not(.checked)')])
          document.querySelector(`[data-leaf="${el.dataset.leaf}"]`).click();
      });
      if (
        !(await pg.evaluate(
          () => document.querySelector('.done-badge') && document.getElementById('toast').classList.contains('show')
        ))
      )
        throw new Error('no "All done" badge or toast');
    });
    await shot('3-kitchen-done');
    await step('edit mode adds and removes a chore', async () => {
      await tap('#editBtn');
      await pg.fill('[data-add="daily"] input', 'Smoke test chore');
      await pg.evaluate(() => document.querySelector('[data-add="daily"] button').click());
      const has = () =>
        pg.evaluate(() => [...document.querySelectorAll('.txt')].some(t => t.textContent === 'Smoke test chore'));
      if (!(await has())) throw new Error('added chore not shown');
      await shot('4-edit', true);
      await pg.evaluate(() => {
        const row = [...document.querySelectorAll('.row')].find(r => r.textContent.includes('Smoke test chore'));
        row.querySelector('.del').click();
      });
      if (await has()) throw new Error('chore not removed');
      await tap('#editBtn');
    });
    await step('assigned name is saved', async () => {
      await pg.fill('#who', 'Tester');
      await pg.reload();
      await pg.waitForTimeout(300);
      if ((await pg.inputValue('#who')) !== 'Tester') throw new Error('name not kept');
      await pg.fill('#who', '');
    });
    await step('settings sheet opens and closes', async () => {
      await tap('#setBtn');
      if (!(await pg.evaluate(() => document.getElementById('sheet').classList.contains('open'))))
        throw new Error('not open');
      await shot('5-settings');
      await tap('#closeSheet');
    });
    await step('a new day clears daily checks but keeps weekly ones', async () => {
      const r = await pg.evaluate(() => {
        state.daily.key = '2000-01-01';
        render();
        return [Object.keys(state.daily.done).length, Object.keys(state.weekly.done).length];
      });
      if (r[0] !== 0 || r[1] === 0) throw new Error(`daily ${r[0]}, weekly ${r[1]}`);
    });
    await step('a new week clears weekly checks', async () => {
      const r = await pg.evaluate(() => {
        state.weekly.key = '2000-01-02';
        render();
        return Object.keys(state.weekly.done).length;
      });
      if (r !== 0) throw new Error(`weekly ${r}`);
    });
    /* sample progress for the compendium: some chores checked in every zone, no names */
    await step('sample progress', async () => {
      await pg.evaluate(() => {
        const s = JSON.parse(localStorage.getItem(LS));
        const pick = (list, every) => list.flatMap(t => (t.sub ? t.sub : [t])).filter((x, i) => i % every === 0);
        s.daily.done = {};
        s.weekly.done = {};
        s.zones.forEach((z, zi) => {
          pick(z.daily, zi === 0 ? 1 : zi + 1).forEach(x => (s.daily.done[x.id] = true));
          pick(z.weekly, 3).forEach(x => (s.weekly.done[x.id] = true));
        });
        s.names = {};
        localStorage.setItem(LS, JSON.stringify(s));
      });
      for (const z of ['z1', 'z2', 'z3', 'z4']) {
        await pg.evaluate(zz => {
          const s = JSON.parse(localStorage.getItem(LS));
          s.active = zz;
          localStorage.setItem(LS, JSON.stringify(s));
        }, z);
        await pg.reload();
        await pg.waitForTimeout(300);
        await shot(`6-sample-${z}`, true);
      }
    });
    await ctx.close();
    n++;
  }
await browser.close();
server.close();
if (problems.length) {
  console.error(`smoke test: ${problems.length} problem(s)\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`smoke test passed: ${n} widths × themes, screenshots in ${path.relative(ROOT, OUT) || OUT}`);
