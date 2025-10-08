const express = require('express');
const router = express.Router();
const controller = require('../controllers/index');

// Correct routes
router.get('/fetch', controller.fetchData);
router.post('/fetch', controller.postData);

module.exports = router;

