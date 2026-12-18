import mongoose from 'mongoose'
const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Student name is required'],
    trim: true,
    minlength: [3, 'Name must contain at least 3 characters'],
    maxlength: [30, 'Name cannot exceed 30 characters']
  },
  age: {
    type: Number,
    required: [true, 'Student age is required'],
    min: [1, 'Age must be at least 1'],
    max: [100, 'Age cannot exceed 100']
  },
  email: {
    type: String,
    required: [true, 'Student email is required'],
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: [true, 'Student password is required']
  },
  role: {
    type: String,
    enum: ["leader", "sportsperson", "best student", "student"],
    default: "student",
    required: [true, 'Student role is required such as leader, sportsperson, best student, student']
  },
  status: {
    type: String,
    enum: {
      values: ['Active', 'On leave'],
      message: 'Status must be Active or On leave'
    },
    default: 'Active'
  },

  college: { type: mongoose.Schema.Types.ObjectId, ref: 'College', required: true }
}, { timestamps: true, versionKey: false })

export const Student = mongoose.models.Student ?? mongoose.model('Student', studentSchema)