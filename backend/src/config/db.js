import dns from 'node:dns';
import mongoose from 'mongoose';

// Use Google DNS so MongoDB Atlas SRV lookup works behind corporate firewalls.
dns.setServers(['8.8.8.8', '8.8.4.4']);

export async function connectDB(uri) {
  await mongoose.connect(uri);
  console.log('MongoDB Atlas connected');
}
