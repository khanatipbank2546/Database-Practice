const fs = require('fs');
const path = require('path');
const https = require('https');

// Helper to recursively copy directories
function copyDir(src, dest) {
  if (fs.cpSync) {
    fs.cpSync(src, dest, { recursive: true, force: true });
  } else {
    // Fallback for older Node versions
    fs.mkdirSync(dest, { recursive: true });
    const entries = fs.readdirSync(src, { withFileTypes: true });
    for (let entry of entries) {
      const srcPath = path.join(src, entry.name);
      const destPath = path.join(dest, entry.name);
      if (entry.isDirectory()) {
        copyDir(srcPath, destPath);
      } else {
        fs.copyFileSync(srcPath, destPath);
      }
    }
  }
}

// Ensure dir exists
function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

// Download a file
function downloadFile(url, dest, callback) {
  const file = fs.createWriteStream(dest);
  https.get(url, (response) => {
    response.pipe(file);
    file.on('finish', () => {
      file.close(callback);
    });
  }).on('error', (err) => {
    fs.unlink(dest, () => {});
    if (callback) callback(err);
  });
}

function run() {
  console.log('Starting offline setup...');

  // 1. Create directories
  ensureDir('libs/monaco');
  ensureDir('libs/sqljs');
  ensureDir('libs/fontawesome/css');
  ensureDir('libs/fontawesome/webfonts');
  ensureDir('libs/fonts/files');
  ensureDir('libs/images');

  // 2. Copy Monaco Editor (AMD version)
  console.log('Copying Monaco Editor...');
  const monacoSrc = 'node_modules/monaco-editor/min/vs';
  const monacoDest = 'libs/monaco/vs';
  if (fs.existsSync(monacoSrc)) {
    copyDir(monacoSrc, monacoDest);
    console.log('Monaco Editor copied.');
  } else {
    console.error('Monaco Editor source not found. Did you run npm install?');
  }

  // 3. Copy SQL.js
  console.log('Copying SQL.js...');
  const sqljsSrcDir = 'node_modules/sql.js/dist';
  if (fs.existsSync(sqljsSrcDir)) {
    fs.copyFileSync(path.join(sqljsSrcDir, 'sql-wasm.js'), 'libs/sqljs/sql-wasm.js');
    fs.copyFileSync(path.join(sqljsSrcDir, 'sql-wasm.wasm'), 'libs/sqljs/sql-wasm.wasm');
    console.log('SQL.js files copied.');
  } else {
    console.error('SQL.js source not found.');
  }

  // 4. Copy FontAwesome
  console.log('Copying FontAwesome...');
  const faCss = 'node_modules/@fortawesome/fontawesome-free/css/all.min.css';
  const faWebfonts = 'node_modules/@fortawesome/fontawesome-free/webfonts';
  if (fs.existsSync(faCss)) {
    fs.copyFileSync(faCss, 'libs/fontawesome/css/all.min.css');
  }
  if (fs.existsSync(faWebfonts)) {
    copyDir(faWebfonts, 'libs/fontawesome/webfonts');
  }
  console.log('FontAwesome copied.');

  // 5. Copy Google Fonts (Inter & Fira Code from fontsource)
  console.log('Copying fonts...');
  const interCss = 'node_modules/@fontsource/inter/index.css';
  const interFiles = 'node_modules/@fontsource/inter/files';
  const firaCss = 'node_modules/@fontsource/fira-code/index.css';
  const firaFiles = 'node_modules/@fontsource/fira-code/files';

  if (fs.existsSync(interCss)) {
    fs.copyFileSync(interCss, 'libs/fonts/inter.css');
  }
  if (fs.existsSync(interFiles)) {
    copyDir(interFiles, 'libs/fonts/files');
  }
  
  if (fs.existsSync(firaCss)) {
    fs.copyFileSync(firaCss, 'libs/fonts/fira-code.css');
  }
  if (fs.existsSync(firaFiles)) {
    copyDir(firaFiles, 'libs/fonts/files');
  }
  console.log('Fonts copied.');

  // 6. Download Google Logo SVG
  console.log('Downloading Google Logo SVG...');
  const googleLogoUrl = 'https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg';
  downloadFile(googleLogoUrl, 'libs/images/google_logo.svg', (err) => {
    if (err) {
      console.error('Failed to download Google G Logo SVG, inlining fallback instead.', err);
    } else {
      console.log('Google Logo SVG downloaded successfully.');
    }
    console.log('Offline setup finished successfully!');
  });
}

run();
