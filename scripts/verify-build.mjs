import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
const configSource = fs.existsSync('astro.config.mjs') ? fs.readFileSync('astro.config.mjs', 'utf8') : '';
const baseMatch = configSource.match(/\bbase\s*:\s*['"]([^'"]+)['"]/);
const base = (baseMatch?.[1] ?? '').replace(/\/$/, '');

const withBase = (route) => {
  if (!base) return route;
  return route === '/' ? `${base}/` : `${base}${route}`;
};

const stripBase = (pathname) => {
  if (!base) return pathname;
  if (pathname === base) return '/';
  if (pathname.startsWith(`${base}/`)) return pathname.slice(base.length);
  return pathname;
};

const errors = [];
const check = (condition, message) => { if (!condition) errors.push(message); };
const expectedRoutes = ['/', '/about', '/team', '/events', '/donate', '/join', '/join/confirmed', '/contact'];
const titles = new Set();
const descriptions = new Set();
let linkCount = 0;

for (const route of expectedRoutes) {
  const file = path.join(root, route.slice(1), 'index.html');
  check(fs.existsSync(file), `Missing route: ${route}`);
  if (!fs.existsSync(file)) continue;
  const html = fs.readFileSync(file, 'utf8');
  const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1];
  const description = html.match(/<meta\b[^>]*name="description"[^>]*content="([^"]+)"/)?.[1];
  check(Boolean(title) && !titles.has(title), `Missing or repeated title: ${route}`);
  check(Boolean(description) && !descriptions.has(description), `Missing or repeated description: ${route}`);
  titles.add(title);
  descriptions.add(description);
  check((html.match(/<h1\b/g) ?? []).length === 1, `Expected one h1: ${route}`);
  check(/<html lang="en"/.test(html), `Missing document language: ${route}`);
  const expectedNavRoute = route === '/join/confirmed' ? '/join' : route;
  const expectedHref = withBase(expectedNavRoute);
  check(
    html.includes(`href="${expectedHref}" aria-current="page"`) || html.includes(`href="${expectedNavRoute}" aria-current="page"`),
    `Missing active navigation: ${route}`
  );
  check(!/hero-pill|\bSDG\b|\bAIU SBG\b|Student Developer Group/.test(html), `Removed badge or outdated name found: ${route}`);

  if (route === '/' || route === '/join') {
    const joiningList = html.match(/<ol class="membership-steps">([\s\S]*?)<\/ol>/)?.[1] ?? '';
    check((joiningList.match(/<li\b/g) ?? []).length === 2, `Expected exactly two joining steps: ${route}`);
    const stepLinks = [...joiningList.matchAll(/href="([^"]+)"/g)].map(match => new URL(match[1].replaceAll('&amp;', '&'), 'https://static.test'));
    check(stepLinks.length === 2, `Each joining step must have one action: ${route}`);
    check(stepLinks[0]?.hostname === 'builder.aws.com' && stepLinks[0]?.searchParams.get('inviteId') === 'c6fba1fa-dab2-4fca-b28e-7090f0955538', `Builder Center invitation missing or changed: ${route}`);
    check(stepLinks[1]?.href === 'https://www.meetup.com/aws-sbg-at-albukhary-international-university/', `Official Meetup group missing or changed: ${route}`);
    check(/certificate of membership/.test(html), `Membership certificate information missing: ${route}`);
    check(/31 January 2027/.test(html), `Founding member deadline missing: ${route}`);
    check(!/Membership opens soon|joining channel is awaiting confirmation|official joining channel will appear/.test(html), `Outdated membership placeholder remains: ${route}`);
  }

  if (route === '/join/confirmed') {
    check(/WhatsApp Community/.test(html), `WhatsApp community link missing on confirmation page`);
    check(/31 January 2027/.test(html), `Founding member deadline missing on confirmation page`);
  }

  let htmlWithoutScripts = html;
  let previousHtmlWithoutScripts;
  do {
    previousHtmlWithoutScripts = htmlWithoutScripts;
    htmlWithoutScripts = htmlWithoutScripts.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  } while (htmlWithoutScripts !== previousHtmlWithoutScripts);
  for (const match of htmlWithoutScripts.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const ref = match[1];
    if (/^(?:https?:|mailto:|data:|tel:)/.test(ref)) continue;
    const url = new URL(ref.replaceAll('&amp;', '&'), `https://static.test${withBase(route) === '/' ? '/' : withBase(route).replace(/\/$/, '') + '/'}`);
    const pathname = stripBase(decodeURIComponent(url.pathname));
    let target = path.join(root, pathname);
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, 'index.html');
    else if (!path.extname(pathname)) target = path.join(target, 'index.html');
    linkCount++;
    check(fs.existsSync(target), `Broken internal reference in ${route}: ${ref}`);
    if (url.hash && fs.existsSync(target) && target.endsWith('.html')) {
      const targetHtml = target === file ? html : fs.readFileSync(target, 'utf8');
      const anchor = decodeURIComponent(url.hash.slice(1));
      check(targetHtml.includes(`id="${anchor}"`), `Missing anchor in ${route}: ${ref}`);
    }
  }
  for (const match of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
    check(/rel="[^"]*noopener/.test(match[0]), `External link missing noopener: ${route}`);
  }
}

if (errors.length) {
  process.stderr.write(errors.join('\n') + '\n');
  process.exitCode = 1;
} else {
  process.stdout.write(`Verified ${expectedRoutes.length} routes and ${linkCount} internal references. Metadata, navigation, assets and anchors passed. Both joining steps, the exact invitation links and membership certificate information passed on Home and Join Us. Removed badge and outdated names are absent.\n`);
}
