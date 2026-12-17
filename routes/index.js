import express from 'express';
const router = express.Router();


import { Student } from '../models/student.js';
import { College } from '../models/college.js';

// Read
router.get('/liststudents', (req, res) => {
  //res.send('Welcome to the Student Management API');

  Student.aggregate([
    {
        $lookup: {
            from: "colleges",
            localField: "college",
            foreignField: "_id",
            as: "collegeDetails"
        }
    },
    {
        $unwind: "$collegeDetails"
    },
    {
        $match: {
            status: "Active"
        }
    },
    {
        $group: {
            _id: "$status",
            totalStudents: { $sum: 1 },
            students: {
                $push: {
                    name: "$name",
                    age: "$age",
                    collegeName: "$collegeDetails.collegeName",
                    phoneNumber: "$collegeDetails.phoneNumber"
                }
            }
        }
    },{
    $sort: { createdAt: 1 }
   }
])
  .then(students => res.json(students))
  .catch(err => res.status(500).json({ error: err.message }));



});
// Create
router.post('/students', async (req, res) => {
  try {

    console.log('Request body:', req.body); // Log the request body for debugging4

    console.log('Request query:', req.query); // Log the request query for debugging


    console.log('Request params:', req.params); // Log the request params for debugging


    const { name, age, status, college } = req.body;

    if (!name || !age) {
      const error = new Error('Name and age are required');
      error.statusCode = 400;
      throw error;
    }
    await Student.create({ name, age, status, college });
    res.status(201).json({ message: 'Student created', student: { name, age, status, college } });


  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update
router.put('/students/:id', async (req, res) => {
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

// Delete

router.delete('/students/:id', async (req, res) => {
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
// Create 
router.post('/colleges', async (req, res) => {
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
//  Read
router.get('/listcolleges', (req, res) => {
  College.find()
    .then(colleges => res.json(colleges))
    .catch(err => res.status(500).json({ error: err.message }));
});

export default router;