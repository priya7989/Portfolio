const mongoose = require('mongoose');

const CertificateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a certificate name'],
    trim: true,
  },
  issuer: {
    type: String,
    required: [true, 'Please provide the issuer name'],
    trim: true,
  },
  date: {
    type: String,
    required: [true, 'Please provide the issue date'],
  },
  credentialUrl: {
    type: String,
    default: '',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Certificate', CertificateSchema);
