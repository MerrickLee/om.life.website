import fs from 'fs';
import path from 'path';

const appDir = './src/app';

const dirs = fs.readdirSync(appDir);
for (const dir of dirs) {
    const pagePath = path.join(appDir, dir, 'page.tsx');
    if (fs.existsSync(pagePath)) {
        let content = fs.readFileSync(pagePath, 'utf8');
        
        // Strip .html from any href that links to internal html pages
        // like href="float-therapy-jersey-city.html"
        content = content.replace(/href="([^"]+)\.html"/g, 'href="/$1"');
        
        // Handle "index" becoming just "/"
        content = content.replace(/href="\/index"/g, 'href="/"');

        fs.writeFileSync(pagePath, content);
        console.log(`Cleaned up internal links in ${dir}`);
    }
}
