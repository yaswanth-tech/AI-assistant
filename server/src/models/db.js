const mongoose = require('mongoose');

let isMongoConnected = false;
const inMemoryStore = {
  conversations: [],
  appointments: [
    {
      _id: 'apt-sample-1',
      studentName: 'Alex Johnson',
      email: 'alex@woxsen.edu.in',
      department: 'Admissions Counselling',
      purpose: 'B.Tech CSE Specialization & Scholarship Guidance',
      dateTime: new Date(Date.now() + 86400000).toISOString(),
      status: 'Confirmed',
      createdAt: new Date().toISOString()
    }
  ],
  notifications: [
    {
      _id: 'notif-1',
      title: 'Welcome to Woxsen University Platform',
      message: 'Woxsen AI Digital Campus Platform is online. Explore the 7 schools, fees, Bloomberg lab, or chat with AI!',
      type: 'info',
      timestamp: new Date().toISOString()
    },
    {
      _id: 'notif-2',
      title: 'Admissions & Scholarships Open',
      message: 'WAT/WDT Admissions for Fall Batch are now accepting applications. Merit scholarships up to 50% available.',
      type: 'announcement',
      timestamp: new Date(Date.now() - 3600000).toISOString()
    }
  ]
};

async function connectDB() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/campus_assistant';
  try {
    mongoose.set('strictQuery', false);
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 2000
    });
    isMongoConnected = true;
    console.log(`[Database] Connected to MongoDB at ${mongoUri}`);
  } catch (err) {
    isMongoConnected = false;
    console.warn(`[Database] MongoDB offline or unreachable (${err.message}). Using resilient in-memory datastore.`);
  }
}

function getStore() {
  return inMemoryStore;
}

function isConnected() {
  return isMongoConnected;
}

module.exports = { connectDB, isConnected, getStore, inMemoryStore };
