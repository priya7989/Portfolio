const Project = require('../models/Project');
const Certificate = require('../models/Certificate');
const mongoose = require('mongoose');

// Mock backup data for offline modes
const localBackupProjects = [
  {
    title: 'CyberNet Dashboard',
    description: 'A futuristic network operations dashboard featuring real-time node statistics, reactive 3D telemetry visualization, and self-healing systems metrics.',
    tech: ['React', 'Three.js', 'Socket.io', 'Express', 'Tailwind CSS'],
    liveUrl: 'https://cybernet.dev',
    githubUrl: 'https://github.com/example/cybernet-dashboard',
    featured: true
  },
  {
    title: 'Quantum Ledger API',
    description: 'A high-throughput distributed blockchain indexer using WebSockets for live transactional synchronization and Redis cache overlays.',
    tech: ['Node.js', 'Express', 'MongoDB', 'Redis', 'WebSockets'],
    liveUrl: '',
    githubUrl: 'https://github.com/example/quantum-ledger',
    featured: true
  },
  {
    title: 'Aegis Core Security Scanner',
    description: 'Autonomous container vulnerability analyzer with live telemetry reporting, custom shell integrations, and Slack alert webhooks.',
    tech: ['Golang', 'Docker', 'React', 'MongoDB', 'ChartJS'],
    liveUrl: 'https://aegis-scan.io',
    githubUrl: 'https://github.com/example/aegis-core',
    featured: false
  },
  {
    title: 'Neon Vault Crypt',
    description: 'Decentralized document storage service utilizing advanced AES-256 encryption, zero-knowledge proofs, and secure local file isolation.',
    tech: ['React', 'Node.js', 'Mongoose', 'Tailwind CSS', 'WebCrypto'],
    liveUrl: 'https://neon-vault.net',
    githubUrl: 'https://github.com/example/neon-vault',
    featured: false
  }
];

const localBackupCertificates = [
  {
    name: 'AWS Certified Solutions Architect – Associate',
    issuer: 'Amazon Web Services (AWS)',
    date: 'Dec 2025',
    credentialUrl: 'https://aws.amazon.com/verification'
  },
  {
    name: 'MongoDB Certified Developer Associate',
    issuer: 'MongoDB Inc.',
    date: 'Oct 2025',
    credentialUrl: 'https://university.mongodb.com/verification'
  },
  {
    name: 'Meta Full-Stack Engineer Specialization',
    issuer: 'Meta / Coursera',
    date: 'Jul 2025',
    credentialUrl: 'https://coursera.org/verification'
  },
  {
    name: 'Kubernetes Administrator (CKA)',
    issuer: 'The Linux Foundation',
    date: 'Feb 2026',
    credentialUrl: 'https://training.linuxfoundation.org/verification'
  }
];

// Helper to check if DB is connected
const isDbConnected = () => mongoose.connection.readyState === 1;

// @desc    Get all projects
// @route   GET /api/projects
// @access  Public
exports.getProjects = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      console.warn('MongoDB connection status: OFFLINE. Serving backup project array.');
      return res.status(200).json({
        success: true,
        count: localBackupProjects.length,
        data: localBackupProjects,
        fallback: true
      });
    }

    const projects = await Project.find().sort({ createdAt: -1 });
    
    if (projects.length === 0) {
      return res.status(200).json({
        success: true,
        count: localBackupProjects.length,
        data: localBackupProjects,
        fallback: true
      });
    }

    res.status(200).json({
      success: true,
      count: projects.length,
      data: projects,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a project
// @route   POST /api/projects
// @access  Public (Simulated Admin)
exports.createProject = async (req, res, next) => {
  try {
    const { title, description, tech, liveUrl, githubUrl, featured } = req.body;

    if (!title || !description || !tech) {
      res.status(400);
      throw new Error('Please provide title, description, and tech tags');
    }

    if (!isDbConnected()) {
      const mockProject = {
        title,
        description,
        tech: Array.isArray(tech) ? tech : tech.split(',').map(t => t.trim()),
        liveUrl,
        githubUrl,
        featured,
        createdAt: new Date(),
        fallback: true
      };
      return res.status(201).json({
        success: true,
        data: mockProject,
        fallback: true
      });
    }

    const project = await Project.create({
      title,
      description,
      tech: Array.isArray(tech) ? tech : tech.split(',').map(t => t.trim()),
      liveUrl,
      githubUrl,
      featured,
    });

    res.status(201).json({
      success: true,
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all certificates
// @route   GET /api/certificates
// @access  Public
exports.getCertificates = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      console.warn('MongoDB connection status: OFFLINE. Serving backup certificate array.');
      return res.status(200).json({
        success: true,
        count: localBackupCertificates.length,
        data: localBackupCertificates,
        fallback: true
      });
    }

    const certificates = await Certificate.find().sort({ date: -1 });

    if (certificates.length === 0) {
      return res.status(200).json({
        success: true,
        count: localBackupCertificates.length,
        data: localBackupCertificates,
        fallback: true
      });
    }

    res.status(200).json({
      success: true,
      count: certificates.length,
      data: certificates,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a certificate
// @route   POST /api/certificates
// @access  Public
exports.createCertificate = async (req, res, next) => {
  try {
    const { name, issuer, date, credentialUrl } = req.body;

    if (!name || !issuer || !date) {
      res.status(400);
      throw new Error('Please provide name, issuer, and date');
    }

    if (!isDbConnected()) {
      const mockCert = {
        name,
        issuer,
        date,
        credentialUrl,
        createdAt: new Date(),
        fallback: true
      };
      return res.status(201).json({
        success: true,
        data: mockCert,
        fallback: true
      });
    }

    const certificate = await Certificate.create({
      name,
      issuer,
      date,
      credentialUrl,
    });

    res.status(201).json({
      success: true,
      data: certificate,
    });
  } catch (error) {
    next(error);
  }
};
