import fs from 'fs';
import path from 'path';

function copyDir(src, dest) {
    if (!fs.existsSync(src)) return;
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

try {
    console.log('Copying static assets to standalone folder...');
    copyDir('.next/static', '.next/standalone/.next/static');
    copyDir('public', '.next/standalone/public');
    console.log('Successfully copied assets.');
} catch (err) {
    console.error('Error copying assets:', err);
    process.exit(1);
}
