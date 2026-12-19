import mongoose from 'mongoose'
//Specify DNS servers to avoid DNS resolution issues in certain environments  
// -- MongoDB Atlas requires DNS resolution to connect to the cluster. If your environment has DNS resolution issues, you can specify DNS servers to use for resolving the MongoDB Atlas cluster hostname.
import dns from 'node:dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);

const databaseUri = process.env.MONGODB_URI ;

export const connectDatabase = async (uri = databaseUri) => {
  if (!uri) {
    throw new Error('MONGODB_URI is required. Set it in employee-backend/.env.')
  }

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
  console.info(`Connected to MongoDB database "${mongoose.connection.name}"`)
}