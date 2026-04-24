const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, 'public');
const indexPath = path.join(baseDir, 'index.html');
const cssDir = path.join(baseDir, 'css');
const jsDir = path.join(baseDir, 'js');

if (!fs.existsSync(cssDir)) fs.mkdirSync(cssDir, { recursive: true });
if (!fs.existsSync(jsDir)) fs.mkdirSync(jsDir, { recursive: true });

let html = fs.readFileSync(indexPath, 'utf-8');

// Extract CSS
const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/);
if (styleMatch) {
  fs.writeFileSync(path.join(cssDir, 'style.css'), styleMatch[1].trim());
  html = html.replace(/<style>[\s\S]*?<\/style>/, '<link rel="stylesheet" href="css/style.css">');
}

// Extract JS
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
if (scriptMatch) {
  const fullScript = scriptMatch[1];
  
  // Split data and logic roughly at STATE
  const parts = fullScript.split(/\/\/ ═══════════════════════════════════════\s*\n\/\/ STATE/);
  
  if (parts.length === 2) {
    fs.writeFileSync(path.join(jsDir, 'data.js'), parts[0].trim());
    const appLogic = '// ═══════════════════════════════════════\n// STATE\n' + parts[1].trim();
    fs.writeFileSync(path.join(jsDir, 'app.js'), appLogic);
    
    html = html.replace(/<script>[\s\S]*?<\/script>/, '<script src="js/data.js"></script>\n<script src="js/app.js"></script>');
  }
}

fs.writeFileSync(indexPath, html);
console.log('Split completed successfully.');
