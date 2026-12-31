// Serve the same endpoint under react-scripts start and Vercel.
const express = require('express');
const contact = require('../api/contact');

module.exports = function setupProxy(app) {
  app.post('/api/portfolio', express.json({ limit: '4kb' }), require('../api/portfolio'));
  app.post('/api/contact', express.json({ limit: '40kb' }), contact);
};
