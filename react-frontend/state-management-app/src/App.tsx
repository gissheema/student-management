import { useState } from 'react'
// @ts-ignore -- studentForm.jsx does not currently have TypeScript declarations.
import StudentForm from './components/studentForm';
// @ts-ignore -- studentList.jsx does not currently have TypeScript declarations.
import StudentList from './components/studentList';
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">

        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
        <button onClick={() => setCount(count - 1)}>
          Decrease
        </button>

        <button onClick={() => setCount(0)}>
          Reset
        </button>
        
        <StudentForm/>
        <StudentList/>


      </section>



    </>
  )
}

export default App
