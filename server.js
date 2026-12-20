const path = require('path');
const express = require('express');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const config = require('./config');
const { connectDatabase } = require('./config/database');
const mainRoutes = require('./routes/main');
const contactRoutes = require('./routes/contact');

const app = express();

// --- View engine -----------------------------------------------------------
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json({ limit: '10kb' }));

// --- Global middleware -----------------------------------------------------
// Serve everything inside /public (css, js, images, documents) at the site root.
app.use(express.static(path.join(__dirname, 'public')));

// Variables available in every EJS template.
app.use((req, res, next) => {
  res.locals.site = config.site;
  res.locals.currentPath = req.path;
  next();
});

// --- Routes ----------------------------------------------------------------
app.use('/', mainRoutes);
app.use('/', contactRoutes);

//------------------------ena zedto 

app.get('/sitemap.xml', (req, res) => {
    res.type('application/xml');

    res.send(`<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
        <url>
            <loc>https://sbaisalah.onrender.com/</loc>
            <changefreq>monthly</changefreq>
            <priority>1.0</priority>
        </url>
    </urlset>
    `);
});

app.get('/robots.txt', (req, res) => {
    res.type('text/plain');

    res.send(`User-agent: *
Allow: /

Sitemap: https://sbaisalah.onrender.com/sitemap.xml
`);
});
// --- 404 handler (no route matched) ---------------------------------------
app.use((req, res) => {
  res.status(404).render('404', { title: 'Page not found' });
});

// --- Error handler (must have 4 arguments so Express recognises it) -------
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (req.path.startsWith('/api/')) {
    const status = err.type === 'entity.parse.failed'
      ? 400
      : err.type === 'entity.too.large'
        ? 413
        : 500;

    console.error('Contact API request failed:', err.name || 'Error');
    return res.status(status).json({
      error: status === 400
        ? 'The request body is invalid.'
        : status === 413
          ? 'The request body is too large.'
          : 'Unable to process the request right now.',
    });
  }

  console.error(err);
  res.status(500).render('error', {
    title: 'Something went wrong',
    // Never leak error details to visitors in production.
    message: config.isProduction ? null : err.message,
  });
});

// --- Start server ----------------------------------------------------------
async function startServer() {
  try {
    await connectDatabase();

    app.listen(config.port, () => {
      console.log(`Server running on http://localhost:${config.port} (${config.env})`);
    });
  } catch (error) {
    console.error('Failed to start the application:', error.message);
    process.exitCode = 1;
  }
}

startServer();
