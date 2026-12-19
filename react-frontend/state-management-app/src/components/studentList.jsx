
// students, deleteStudent are props passed from the parent component (App)
import { useSelector, useDispatch } from "react-redux";
import { deleteStudent } from "../features/students/studentSlice";

function StudentList() {
    const students = useSelector(
        (state) => state.students.students
    );

    console.log("students", students);

    const dispatch = useDispatch();
    return (
        <div>

            <h3>Student List</h3>

            {
                students.length === 0 ? (
                    <p>No students added yet.</p>
                ) : (
                    <ul>
                        {students.map((student, index) => (
                            <li key={index}>
                                {student.name}

                                <button onClick={() => dispatch(deleteStudent(student.id))}>
                                    Delete
                                </button>
                            </li>
                        ))}
                    </ul>
                )
            }

           

        </div>
    );
}

export default StudentList;