const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const exts = ['.ts', '.tsx'];
const files = [];

function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const file = path.join(dir, name);
    const stat = fs.statSync(file);
    if (stat.isDirectory()) {
      if (name === 'node_modules' || name === '.git') continue;
      walk(file);
    } else if (exts.includes(path.extname(name))) {
      files.push(file);
    }
  }
}
walk(root);

const importLine = 'import { apiUrl } from "@/lib/getBaseUrl";';
let changedFiles = 0;

files.forEach((file) => {
  let content = fs.readFileSync(file, 'utf8');
  const original = content;

  const hasManualBase = /const\s+(?:baseUrl|api|apiUrl)\s*=\s*process\.env\.(NEXT_PUBLIC_BASE_URL|NEXT_PUBLIC_SITE_URL|BASE_URL|NEXT_PUBLIC_URL)\s*\|\|\s*"https:\/\/cybrom\.com";?/.test(content) || /const\s+(?:baseUrl|api|apiUrl)\s*=\s*process\.env\.NEXT_PUBLIC_BASE_URL\s*\|\|\s*'';?/.test(content);
  if (!hasManualBase) return;

  content = content.replace(/const\s+(baseUrl|api|apiUrl)\s*=\s*process\.env\.(NEXT_PUBLIC_BASE_URL|NEXT_PUBLIC_SITE_URL|BASE_URL|NEXT_PUBLIC_URL)\s*\|\|\s*"https:\/\/cybrom\.com";?/g, '');
  content = content.replace(/const\s+(baseUrl|api|apiUrl)\s*=\s*process\.env\.NEXT_PUBLIC_BASE_URL\s*\|\|\s*'';?/g, '');

  content = content.replace(/fetch\(\s*`\$\{(baseUrl|api|apiUrl)\}\/api\/([^`]*?)`\s*\)/g, (_, varName, rest) => {
    return `fetch(apiUrl('/api/${rest}'))`;
  });

  content = content.replace(/fetch\(\s*`\$\{(baseUrl|api|apiUrl)\}\/api\/([^`]*?)`\s*,/g, (_, varName, rest) => {
    return `fetch(apiUrl('/api/${rest}',`;
  });

  content = content.replace(/fetch\(\s*`\$\{(baseUrl|api|apiUrl)\}\/([^`]*?)`\s*\)/g, (_, varName, rest) => {
    return `fetch(apiUrl('/${rest}'))`;
  });

  if (/apiUrl\(/.test(content) && !/import\s+\{\s*apiUrl\s*\}/.test(content)) {
    const importRegex = /((?:import\s+[\s\S]+?from\s+['"][^'"]+['"];?\s*))/;
    const match = content.match(importRegex);
    if (match) {
      content = content.replace(match[1], `${match[1]}${importLine}\n`);
    } else {
      content = `${importLine}\n${content}`;
    }
  }

  content = content.replace(/\n{3,}/g, '\n\n');

  if (content !== original) {
    fs.writeFileSync(file, content, 'utf8');
    changedFiles += 1;
    console.log('Updated', file);
  }
});

console.log('Done. Files changed:', changedFiles);
