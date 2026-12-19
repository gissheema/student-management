
import { useState } from "react";
import { useDispatch} from "react-redux";
import { addStudent } from "../features/students/studentSlice";
import { initialState} from "../features/students/studentSlice";
function StudentForm() {
    const [name, setName] = useState(initialState.name);
    const dispatch = useDispatch();
    return (
        <div>
            <h3>Add Student</h3>
            <input
                type="text"
                value={name}
                placeholder="Enter student name"
                onChange={(e) => setName(e.target.value) }
            />
            <button onClick={() => dispatch(addStudent({ id: Date.now(), name }))}>
                Add Student
            </button>
        </div>
    );
}

export default StudentForm;