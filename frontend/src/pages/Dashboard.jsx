import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'

export default function Dashboard() {
  const [tasks, setTasks] = useState([])
  const [notes, setNotes] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([api.get('/tasks'), api.get('/notes')])
      .then(([taskRes, noteRes]) => { setTasks(taskRes.data); setNotes(noteRes.data) })
      .catch(() => setError('Could not load dashboard data'))
  }, [])

  const completed = tasks.filter((task) => task.status === 'completed').length
  const pending = tasks.length - completed

  return <>
    <header className="page-header"><div><p>OVERVIEW</p><h1>Dashboard</h1></div></header>
    {error && <div className="error">{error}</div>}
    <section className="stats-grid">
      <div className="stat-card"><span>Total tasks</span><strong>{tasks.length}</strong></div>
      <div className="stat-card"><span>Completed</span><strong>{completed}</strong></div>
      <div className="stat-card"><span>Pending</span><strong>{pending}</strong></div>
      <div className="stat-card"><span>Notes</span><strong>{notes.length}</strong></div>
    </section>
    <section className="dashboard-grid">
      <div className="panel"><div className="panel-head"><h2>Recent tasks</h2><Link to="/tasks">View all</Link></div>
        {tasks.slice(0, 5).map((task) => <div className="list-row" key={task._id}><span className={task.status === 'completed' ? 'done' : ''}>{task.title}</span><small>{task.priority}</small></div>)}
        {!tasks.length && <p className="empty">No tasks yet.</p>}
      </div>
      <div className="panel"><div className="panel-head"><h2>Pinned notes</h2><Link to="/notes">View all</Link></div>
        {notes.filter((note) => note.pinned).slice(0, 5).map((note) => <div className="list-row" key={note._id}><span>{note.title}</span><small>{note.category}</small></div>)}
        {!notes.some((note) => note.pinned) && <p className="empty">No pinned notes.</p>}
      </div>
    </section>
  </>
}
