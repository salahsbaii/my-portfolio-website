const express = require('express');

const config = require('../config');

const router = express.Router();

// GET /  ->  homepage
router.get('/', (req, res) => {
  res.render('index', { title: 'Home' });
});

// GET /styleguide  ->  visual reference for the design system.
// Development only: in production this route does not exist, so it returns the 404 page.
if (!config.isProduction) {
  router.get('/styleguide', (req, res) => {
    res.render('styleguide', { title: 'Style guide' });
  });
}

module.exports = router;
