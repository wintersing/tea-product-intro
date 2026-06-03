const fs = require('fs');
const path = require('path');
const mdDir = path.join(__dirname, '../md');
const outPath = path.join(__dirname, 'md-data.js');
const viewPath = path.join(__dirname, 'md-view.html');

function walkDir(dir, result) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkDir(fullPath, result);
    } else if (entry.name.endsWith('.md')) {
      const key = entry.name.replace('.md', '');
      result[key] = fs.readFileSync(fullPath, 'utf-8');
    }
  }
}

try {
  console.log('[1/2] Running build_data.js...');
  require('./build_data.js');

  console.log('[2/2] Generating md-data.js...');
  const result = {};
  walkDir(mdDir, result);
  fs.writeFileSync(outPath, 'window.mdContent = ' + JSON.stringify(result) + ';\n', 'utf-8');
  console.log('Successfully generated md-data.js (' + Object.keys(result).length + ' files)');

  const version = Date.now();
  let html = fs.readFileSync(viewPath, 'utf-8');
  html = html.replace(/<script src="md-data\.js(\?v=\d+)?"><\/script>/, `<script src="md-data.js?v=` + version + `"></script>`);
  fs.writeFileSync(viewPath, html, 'utf-8');
  console.log('Successfully updated md-view.html cache buster: v=' + version);
} catch (err) {
  console.error('Error:', err);
  process.exit(1);
}
