/**
 * After `expo export --platform web`: makes dist/ installable from the browser
 * ("Add to Home Screen" on iPhone) and ready for GitHub Pages.
 *
 *   node scripts/web-pwa.js [baseUrl]     e.g. /phantom
 *
 * - manifest + Apple tags, so it opens full screen with the Phantom icon
 * - 404.html = index.html, so links like /phantom/trips?join=… load the app
 * - .nojekyll, so Pages serves the _expo folder
 */
const fs = require('fs');
const path = require('path');

const base = (process.argv[2] || '').replace(/\/+$/, '');
const dist = path.join(__dirname, '..', 'dist');
const indexPath = path.join(dist, 'index.html');

fs.copyFileSync(path.join(__dirname, '..', 'assets/images/icon.png'), path.join(dist, 'icon.png'));
fs.writeFileSync(
  path.join(dist, 'manifest.webmanifest'),
  JSON.stringify(
    {
      name: 'Phantom',
      short_name: 'Phantom',
      description: 'Your trips, day by day.',
      start_url: `${base}/`,
      scope: `${base}/`,
      display: 'standalone',
      background_color: '#ffffff',
      theme_color: '#208AEF',
      icons: [{ src: `${base}/icon.png`, sizes: '1024x1024', type: 'image/png', purpose: 'any' }],
    },
    null,
    2,
  ),
);

const tags = [
  `<link rel="manifest" href="${base}/manifest.webmanifest">`,
  `<link rel="apple-touch-icon" href="${base}/icon.png">`,
  '<meta name="apple-mobile-web-app-capable" content="yes">',
  '<meta name="mobile-web-app-capable" content="yes">',
  '<meta name="apple-mobile-web-app-title" content="Phantom">',
  '<meta name="apple-mobile-web-app-status-bar-style" content="default">',
  '<meta name="theme-color" content="#208AEF">',
].join('\n    ');

let html = fs.readFileSync(indexPath, 'utf8');
if (!html.includes('rel="manifest"')) html = html.replace('</head>', `    ${tags}\n  </head>`);
// Let the page reach under the iPhone's notch and home bar; the app pads for them.
html = html.replace(/<meta name="viewport" content="([^"]*)"/, (m, c) =>
  c.includes('viewport-fit') ? m : `<meta name="viewport" content="${c}, viewport-fit=cover"`,
);
fs.writeFileSync(indexPath, html);
fs.writeFileSync(path.join(dist, '404.html'), html);
fs.writeFileSync(path.join(dist, '.nojekyll'), '');
console.log(`Web app ready in dist/ (base "${base || '/'}")`);
