// Generates public/qr.svg pointing at the deployed site. Run: npm run qr -- https://your.url/
import { writeFileSync } from 'node:fs';
import QRCode from 'qrcode';

const url = process.argv[2] || 'https://groovylab.github.io/Present-30/';
const svg = await QRCode.toString(url, { type: 'svg', errorCorrectionLevel: 'H', margin: 2, color: { dark: '#143a70', light: '#faf6ee' } });
writeFileSync(new URL('../public/qr.svg', import.meta.url), svg);
console.log('QR written for', url);
