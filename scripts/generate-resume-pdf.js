const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const puppeteer = require('puppeteer');

const DIST_DIR = path.resolve(__dirname, '..', 'dist', 'siddheshwar.tekale', 'browser');
const PORT = 4173;
const mode = process.argv[2] === 'resume' ? 'resume' : 'cv';
const OUTPUT_PDF = path.resolve(
  __dirname,
  '..',
  mode === 'resume' ? 'siddheshwar.tekale_resume_1-2_pages.pdf' : 'siddheshwar.tekale_cv_5-6_pages.pdf'
);

function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  switch (ext) {
    case '.html':
      return 'text/html; charset=utf-8';
    case '.js':
      return 'application/javascript; charset=utf-8';
    case '.css':
      return 'text/css; charset=utf-8';
    case '.json':
      return 'application/json; charset=utf-8';
    case '.svg':
      return 'image/svg+xml';
    case '.png':
      return 'image/png';
    case '.jpg':
    case '.jpeg':
      return 'image/jpeg';
    case '.woff':
      return 'font/woff';
    case '.woff2':
      return 'font/woff2';
    default:
      return 'application/octet-stream';
  }
}

function createStaticServer(rootDir, port) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const requestPath = decodeURIComponent(req.url.split('?')[0]);
      const safePath = requestPath === '/' ? '/index.html' : requestPath;
      const fullPath = path.join(rootDir, safePath);

      if (!fullPath.startsWith(rootDir)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }

      fs.stat(fullPath, (err, stats) => {
        if (err || !stats.isFile()) {
          res.writeHead(404);
          res.end('Not found');
          return;
        }

        res.writeHead(200, { 'Content-Type': getMimeType(fullPath) });
        fs.createReadStream(fullPath).pipe(res);
      });
    });

    server.on('error', reject);
    server.listen(port, () => resolve(server));
  });
}

async function generatePdf() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error(
      `Build output not found at ${DIST_DIR}. Run "ng build" before generating PDF.`
    );
  }

  const server = await createStaticServer(DIST_DIR, PORT);
  const browser = await puppeteer.launch({ headless: true });

  try {
    const page = await browser.newPage();
    await page.goto(`http://localhost:${PORT}/?mode=${mode}`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('.resume-page', { timeout: 15000 });

    await page.pdf({
      path: OUTPUT_PDF,
      format: 'A4',
      printBackground: true,
      margin: {
        top: '8mm',
        right: '8mm',
        bottom: '8mm',
        left: '8mm'
      }
    });

    console.log(`Created ${mode.toUpperCase()} PDF: ${OUTPUT_PDF}`);
  } finally {
    await browser.close();
    server.close();
  }
}

generatePdf().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
