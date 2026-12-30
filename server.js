import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, 'dist');

const app = express();
app.disable('x-powered-by');

// API routes
app.get('/api/health', (req, res) => res.json({ ok: true }));

app.use('/api', (req, res) => res.status(404).json({ ok: false, error: 'Not found.' }));

// Node cannot run PHP, so never serve the PHP source copied into dist/
app.use((req, res, next) => {
  if (/\.php/i.test(decodeURIComponent(req.path))) return res.sendStatus(404);
  next();
});

// Built client assets
app.use(express.static(distDir));

// React Router fallback
app.get('*', (req, res) => res.sendFile(path.join(distDir, 'index.html')));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server listening on port ${port}`));
