// routes/policy.routes.js
const express = require('express');
const router = express.Router(); 
const { calculate } = require('../controllers/policy.controller');
const auth = require('../middleware/auth.middleware');

router.post('/calculate', auth, calculate);
module.exports = router;
