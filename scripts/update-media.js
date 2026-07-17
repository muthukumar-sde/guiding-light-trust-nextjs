const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '../src');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

const mediaMap = {
  '@media (max-width: 480px)': '@include respond-to(mobile)',
  '@media (max-width: 576px)': '@include respond-to(tablet-sm)',
  '@media (max-width: 767px)': '@include respond-to(tablet-strict)',
  '@media (max-width: 768px)': '@include respond-to(tablet)',
  '@media (max-width: 991px)': '@include respond-to(desktop-strict)',
  '@media (max-width: 992px)': '@include respond-to(desktop)',
  '@media (max-width: 1200px)': '@include respond-to(large)'
};

walkDir(srcDir, function(filePath) {
  if (filePath.endsWith('.scss')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let originalContent = content;

    // Check if file uses @media
    if (content.includes('@media')) {
      for (const [media, mixin] of Object.entries(mediaMap)) {
        // use regex to replace while preserving indentation
        // we can just replace the exact string since we assume standard formatting
        const regex = new RegExp(media.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
        content = content.replace(regex, mixin);
      }

      // We also need to add `@use ... mixins` at the top of the file if it's not globals.scss or variables.scss
      if (content !== originalContent && !filePath.includes('_mixins.scss') && !filePath.includes('_variables.scss')) {
        // find relative path to styles directory
        const stylesDir = path.join(__dirname, '../src/styles');
        let relativePath = path.relative(path.dirname(filePath), stylesDir).replace(/\\/g, '/');
        if (!relativePath.startsWith('.')) {
          relativePath = './' + relativePath;
        }
        const mixinImport = `@use '${relativePath}/mixins' as *;\n`;
        
        // Add import at the top
        if (!content.includes(mixinImport.trim())) {
          content = mixinImport + content;
        }

        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated ${filePath}`);
      }
    }
  }
});
