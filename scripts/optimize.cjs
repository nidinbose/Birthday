const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const dirPath = path.join(__dirname, '../public/Images');
const outDir = path.join(__dirname, '../public/OptimizedImages');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir);
}

async function optimizeImages() {
  try {
    const files = fs.readdirSync(dirPath);
    console.log(`Found ${files.length} files. Starting optimization...`);

    for (const file of files) {
      if (file.match(/\.(jpg|jpeg|png)$/i)) {
        const extPath = path.join(dirPath, file);
        const outPath = path.join(outDir, file);

        console.log(`Optimizing to new folder: ${file}...`);
        
        await sharp(extPath)
          .resize({ width: 1200, withoutEnlargement: true })
          .jpeg({ quality: 80, progressive: true })
          .toFile(outPath);
        
        console.log(`Successfully optimized: ${file}`);
      }
    }
    console.log('All images optimized and saved in /public/OptimizedImages !');
  } catch (error) {
    console.error('Error optimizing images:', error);
  }
}

optimizeImages();
