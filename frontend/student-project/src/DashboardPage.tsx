import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './DashboardPage.css'

type Student = {
  _id?: string
  name: string
  email: string
  age: number
  status?: string
}

type StudentsResponse = {
  message?: string
  data?: Student[]
}

function DashboardPage() {
  const navigate = useNavigate()
  const [students, setStudents] = useState<Student[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const studentName = localStorage.getItem('studentName') || 'Student'

  useEffect(() => {
    const controller = new AbortController()
    const token = localStorage.getItem('studentToken')

    async function loadStudents() {
      try {

      // REST API call to fetch student data from the backend to the frontend
        const response = await fetch('http://localhost:8500/api/list', {
          headers: { Authorization: `Bearer ${token}`, role: localStorage.getItem('studentRole') || '' },
          signal: controller.signal,
        })
        const result = await response.json() as StudentsResponse

        if (response.status === 401) {
          localStorage.removeItem('studentToken')
          localStorage.removeItem('studentName')
          localStorage.removeItem('studentRole')
          navigate('/login', { replace: true })
          return
        }

        if (!response.ok) {
          throw new Error(result.message || 'Could not load students.')
        }


        const studentsData = JSON.stringify(result);

        setStudents(studentsData ? JSON.parse(studentsData) : [])
      } catch (loadError) {
        if (loadError instanceof Error && loadError.name !== 'AbortError') {
          setError(loadError.message || 'Could not connect to the student API.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    void loadStudents()
    return () => controller.abort()
  }, [navigate])

  function handleLogout() {
    localStorage.removeItem('studentToken')
    localStorage.removeItem('studentName')
    navigate('/login', { replace: true })
  }

  const activeCount = students.filter((student) => (student.status || 'Active') === 'Active').length
  const leaveCount = students.filter((student) => student.status === 'On leave').length

  return (
    <main className="dashboard-shell">
      <header className="dashboard-nav">
        <a className="dashboard-brand" href="/dashboard">
          <span className="brand-mark" aria-hidden="true">S</span>
          <span>study<span className="brand-dot">.</span>space</span>
        </a>
        <div className="dashboard-account">
          <span className="account-name">{studentName}</span>
          <button className="logout-button" type="button" onClick={handleLogout}>
            Log out <span aria-hidden="true">↗</span>
          </button>
        </div>
      </header>

      <section className="dashboard-content" aria-labelledby="dashboard-title">
        <div className="dashboard-heading">
          <div>
            <p className="dashboard-eyebrow">STUDENT PORTAL</p>
            <h1 id="dashboard-title">Your dashboard</h1>
            <p className="dashboard-subtitle">Welcome back, {studentName}. Here’s the latest from your student directory.</p>
          </div>
          <span className="dashboard-date">OVERVIEW&nbsp; / &nbsp;STUDENTS</span>
        </div>

        <div className="dashboard-stats" aria-label="Student summary">
          <article className="stat-item">
            <span className="stat-label">TOTAL STUDENTS</span>
            <strong>{isLoading ? '—' : students.length}</strong>
            <span className="stat-caption">In the directory</span>
          </article>
          <article className="stat-item">
            <span className="stat-label">ACTIVE</span>
            <strong>{isLoading ? '—' : activeCount}</strong>
            <span className="stat-caption">Currently enrolled</span>
          </article>
          <article className="stat-item">
            <span className="stat-label">ON LEAVE</span>
            <strong>{isLoading ? '—' : leaveCount}</strong>
            <span className="stat-caption">Temporarily away</span>
          </article>
        </div>

        <section className="directory-section" aria-labelledby="directory-title">
          <div className="directory-heading">
            <div>
              <h2 id="directory-title">Student directory</h2>
              <p>Student records and current status</p>
            </div>
            <span className="record-count">{isLoading ? 'Loading' : `${students.length} records`}</span>
          </div>

          {error && <p className="directory-message error-message" role="alert">{error}</p>}
          {isLoading && <p className="directory-message">Loading student records…</p>}
          {!isLoading && !error && students.length === 0 && (
            <p className="directory-message">No student records found.</p>
          )}

          {!isLoading && !error && students.length > 0 && (
            <div className="student-table-wrap">
              <table className="student-table">
                <thead>
                  <tr>
                    <th scope="col">Student</th>
                    <th scope="col">Email</th>
                    <th scope="col">Age</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student, index) => (
                    <tr key={student._id || student.email || index}>
                      <td className="student-name">{student.name}</td>
                      <td>{student.email}</td>
                      <td>{student.age}</td>
                      <td><span className="status-label">{student.status || 'Active'}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </section>
    </main>
  )
}

export default DashboardPage