import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
const router = express.Router();
import { Student } from '../models/student.js';
import { College } from '../models/college.js';
import authMiddleware from '../middleware/authMiddleware.js';
import authorize from '../middleware/roleMiddleware.js';
// list of students with college details in dashboard page
router.get('/list',authMiddleware, authorize("student","leader"), (req, res) => {
  Student.aggregate([
    {
      $lookup: {
        from: "colleges",
        localField: "college",
        foreignField: "_id",
        as: "collegeDetails"
      }
    }
  ])
    .then(students => res.json(students))
    .catch(err => res.status(500).json({ error: err.message }));



});
// Student registration API
router.post('/register', async (req, res) => {
  try {
    const { name, age, status, college, email, password,role } = req.body;

    if (!name || !age) {
      const error = new Error('Name and age are required');
      error.statusCode = 400;
      throw error;
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    let existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      const error = new Error('Email already exists');
      error.statusCode = 400;
      throw error;
    }
    let saveStudentObj = { password: hashedPassword, name, age, status, college, email, role };

    await Student.create(saveStudentObj);
    res.status(201).json({ message: 'Student created', student: { name, age, status, college, email, role } });


  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// update student details
router.put('/students/:id',authMiddleware,authorize("leader"), async (req, res) => {
  try {
    const { id } = req.params;
    const { name, age, status } = req.body;


    console.log('Request body:', req.body); // Log the request body for debugging

    console.log('Request query:', req.query); // Log the request query for debugging

    console.log('Request params:', req.params); // Log the request params for debugging

    if (!name || !age) {
      const error = new Error('Name and age are required');
      error.statusCode = 400;
      throw error;
    }


    const updatedStudent = await Student.findByIdAndUpdate(id, { name, age, status }, { new: true });

    if (!updatedStudent) {
      const error = new Error('Student not found');
      error.statusCode = 404;
      throw error;
    }

    res.json({ message: 'Student updated', student: updatedStudent });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// delete student details

router.delete('/students/:id',authMiddleware,authorize("leader"), async (req, res) => {
  try {
    const { id } = req.params;
    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      const error = new Error('Student not found');
      error.statusCode = 404;
      throw error;
    }
    res.json({ message: 'Student deleted', student: deletedStudent });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
// create college API 
router.post('/colleges',authMiddleware,authorize("leader"), async (req, res) => {
  try {
    const { collegeName, phoneNumber, status } = req.body;
    if (!collegeName || !phoneNumber) {
      const error = new Error('College name and phone number are required');
      error.statusCode = 400;
      throw error;
    }
    const newCollege = await College.create({ collegeName, phoneNumber, status });
    res.status(201).json({ message: 'College created', college: newCollege });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
//  list colleges API
router.get('/listcolleges',authMiddleware,authorize("leader"), (req, res) => {
  College.find()
    .then(colleges => res.json(colleges))
    .catch(err => res.status(500).json({ error: err.message }));
});
// login API
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const student = await Student.findOne({ email });

    if (!student) {
      return res.status(404).json({
        message: 'Student not found'
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      student.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: 'Invalid password'
      });
    }

    console.log(process.env.JWT_SECRET);

    const token = jwt.sign(
      { id: student._id },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({
      message: 'Login successful',
      token,
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        role: student.role,
      }
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});



export default router;