const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ai_ids';

    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);

    mongoose.connection.on('error', (err) => {
      console.error('MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('MongoDB disconnected. Attempting to reconnect...');
    });

    mongoose.connection.on('reconnected', () => {
      console.log('MongoDB reconnected.');
    });

    // Seed demo data on first connection if DB is empty
    mongoose.connection.once('open', async () => {
      try {
        const Alert = require('../models/Alert');
        const NetworkLog = require('../models/NetworkLog');
        const count = await Alert.countDocuments();
        if (count === 0) {
          await seedDemoData(Alert, NetworkLog);
        }
      } catch (err) {
        // Non-fatal: seeding failed, continue
      }
    });

  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.warn('Running without database — some endpoints will return demo data.');
  }
};

async function seedDemoData(Alert, NetworkLog) {
  const severities = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
  const attackTypes = ['DoS', 'Probe', 'R2L', 'U2R', 'Normal'];
  const statuses = ['OPEN', 'INVESTIGATING', 'RESOLVED'];
  const protocols = ['TCP', 'UDP', 'ICMP'];

  const alerts = Array.from({ length: 50 }, (_, i) => ({
    title: [
      'Port Scan Detected',
      'Brute Force Login Attempt',
      'SQL Injection Attempt',
      'DDoS Attack Pattern',
      'Privilege Escalation',
      'Data Exfiltration',
      'Malware Beacon',
      'Buffer Overflow',
      'Command Injection',
      'Suspicious DNS Query',
    ][i % 10],
    description: `AI model detected anomalous network behavior matching attack patterns with high confidence.`,
    severity: severities[i % severities.length],
    status: statuses[i % statuses.length],
    attackType: attackTypes[i % attackTypes.length],
    sourceIP: `${10 + (i % 200)}.${i % 256}.${(i * 7) % 256}.${(i * 13) % 256}`,
    destinationIP: `192.168.1.${(i * 3) % 256}`,
    port: [21, 22, 23, 25, 53, 80, 443, 3306, 5432, 8080][i % 10],
    protocol: protocols[i % protocols.length],
    timestamp: new Date(Date.now() - i * 1800000),
    confidence: 0.75 + (Math.random() * 0.25),
    resolved: statuses[i % statuses.length] === 'RESOLVED',
  }));

  await Alert.insertMany(alerts);

  const logs = Array.from({ length: 100 }, (_, i) => ({
    sourceIP: `192.168.${i % 255}.${(i * 7) % 256}`,
    destinationIP: `10.0.0.${i % 255}`,
    protocol: protocols[i % protocols.length],
    port: [80, 443, 22, 3306][i % 4],
    duration: Math.floor(Math.random() * 3600),
    bytesIn: Math.floor(Math.random() * 1000000),
    bytesOut: Math.floor(Math.random() * 500000),
    packetsIn: Math.floor(Math.random() * 1000),
    packetsOut: Math.floor(Math.random() * 500),
    flags: ['SYN', 'ACK'].slice(0, (i % 2) + 1),
    timestamp: new Date(Date.now() - i * 600000),
  }));

  await NetworkLog.insertMany(logs);
  console.log('Demo data seeded successfully.');
}

module.exports = connectDB;
