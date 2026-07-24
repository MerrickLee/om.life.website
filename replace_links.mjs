import fs from 'fs';
import path from 'path';

const mappings = {
    'float-therapy-jersey-city': 'https://omlife.floathelm.com/store/services/1205118',
    'infrared-sauna-jersey-city': 'https://omlife.floathelm.com/store/services/1205955',
    'fire-and-ice-jersey-city': 'https://omlife.floathelm.com/store/services/1235924',
    'massage-therapy-jersey-city': 'https://omlife.floathelm.com/store/services/1204217',
    'hypno-reiki-jersey-city': 'https://omlife.floathelm.com/store/services/1219645',
    'fascial-stretch-jersey-city': 'https://omlife.floathelm.com/store/services/1209949',
    'normatec-jersey-city': 'https://omlife.floathelm.com/store/services/1201327',
    'sonic-vibration-jersey-city': 'https://omlife.floathelm.com/store/services/1222462',
    'corporate-wellness-jersey-city': 'https://omlife.floathelm.com/store',
    'breathwork-jersey-city': 'https://omlife.floathelm.com/store',
};

const appDir = './src/app';

const dirs = fs.readdirSync(appDir);
for (const dir of dirs) {
    const pagePath = path.join(appDir, dir, 'page.tsx');
    if (fs.existsSync(pagePath)) {
        let content = fs.readFileSync(pagePath, 'utf8');
        const targetUrl = mappings[dir] || 'https://omlife.floathelm.com/store';
        
        // Replace href="book.html"
        content = content.replace(/href="book\.html"/g, `href="${targetUrl}" target="_blank" rel="noopener noreferrer"`);
        // We also have some generic href="pricing.html" or href="gift-cards.html" which should just be "/pricing"
        content = content.replace(/href="pricing\.html"/g, `href="/pricing"`);
        content = content.replace(/href="gift-cards\.html"/g, `href="/gift-cards"`);
        content = content.replace(/href="services\.html"/g, `href="/services"`);
        
        fs.writeFileSync(pagePath, content);
        console.log(`Updated ${dir} -> ${targetUrl}`);
    }
}
