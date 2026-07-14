const express = require('express');
const router = express.Router();
const { getCertificates, createCertificate } = require('../controllers/projectController');

router.route('/')
  .get(getCertificates)
  .post(createCertificate);

module.exports = router;
