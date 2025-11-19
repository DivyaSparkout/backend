const express = require('express');
const router = express.Router();
const { getHome, createHome } = require('../controllers/homeController');

router.get('/', getHome);
router.post('/', createHome);

module.exports = router;
