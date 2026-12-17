import mongoose from 'mongoose'
const CollegeSchema = new mongoose.Schema({
  collegeName: { type: String, required: true, trim: true },
  phoneNumber: { type: String, required: true, trim: true },
  status: { type: String, enum: ['Open', 'Closed'], default: 'Open' },
}, { timestamps: true, versionKey: false })

export const College = mongoose.models.College ?? mongoose.model('College', CollegeSchema)