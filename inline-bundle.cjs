const fs = require('fs');

const html = fs.readFileSync('dist/index.html', 'utf8');
const css = fs.readFileSync('dist/assets/index-Du-LXH3c.css', 'utf8');
const js = fs.readFileSync('dist/assets/index-eciE9E5K.js', 'utf8');
const favicon = fs.readFileSync('dist/favicon.svg');

const faviconBase64 = Buffer.from(favicon).toString('base64');

let result = html
  .replace('<link rel="stylesheet" crossorigin href="/assets/index-Du-LXH3c.css">', '<style>' + css + '</style>')
  .replace('<script type="module" crossorigin src="/assets/index-eciE9E5K.js"></script>', '<script>' + js + '</script>')
  .replace('href="/favicon.svg"', 'href="data:image/svg+xml;base64,' + faviconBase64 + '"');

fs.writeFileSync('bundle.html', result);
console.log('Bundle created: bundle.html (' + (result.length / 1024).toFixed(1) + ' KB)');