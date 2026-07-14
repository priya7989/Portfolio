const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Project = require('./models/Project');
const Certificate = require('./models/Certificate');

// Attempt to load .env from parent folder
dotenv.config({ path: '../.env' });
// Fallback for local folder
dotenv.config();

const projects = [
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

const certificates = [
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

const seedDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio';
    console.log('Connecting to MongoDB at:', mongoUri);
    
    await mongoose.connect(mongoUri);
    console.log('Connected to database.');

    // Clear existing data
    await Project.deleteMany({});
    console.log('Cleared existing projects.');
    
    await Certificate.deleteMany({});
    console.log('Cleared existing certificates.');

    // Insert new data
    await Project.insertMany(projects);
    console.log('Seeded 4 sample projects.');
    
    await Certificate.insertMany(certificates);
    console.log('Seeded 4 sample certificates.');

    console.log('Database seeding completed successfully.');
    process.exit(0);
  } catch (error) {
    console.warn('Warning: Could not connect to MongoDB for seeding (ECONNREFUSED). Local runtime mock data fallback will be used in controllers.', error.message);
    process.exit(0);
  }
};

seedDB();
