import mongoose from 'mongoose'

const databaseUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/student-app';

export const connectDatabase = async (uri = databaseUri) => {
  if (!uri) {
    throw new Error('MONGODB_URI is required. Set it in employee-backend/.env.')
  }

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
  console.info(`Connected to MongoDB database "${mongoose.connection.name}"`)
}