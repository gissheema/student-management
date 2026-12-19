import { createSlice } from "@reduxjs/toolkit";

export const initialState = {
  name:"",
  students: [
    { id: 1, name: "Arun" },
    { id: 2, name: "Priya" },
    { id: 3, name: "Rahul" }
  ]
};

const studentSlice = createSlice({

  name: "students",

  initialState,

  reducers: {

    // Add Student
    addStudent: (state, action) => {

      state.students.push(action.payload);
      state.name = "";

    },

    // Delete Student
    deleteStudent: (state, action) => {

      console.log("Deleting student with ID:", action.payload);

      state.students = state.students.filter(
        student => student.id !== action.payload
      );

    },

    // Update Student
    updateStudent: (state, action) => {

      const student = state.students.find(
        student => student.id === action.payload.id
      );

      if (student) {
        student.name = action.payload.name;
      }

    }

  }

});

export const {
  addStudent,
  deleteStudent,
  updateStudent
} = studentSlice.actions;

export default studentSlice.reducer;
