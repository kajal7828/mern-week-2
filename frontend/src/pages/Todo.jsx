import { useEffect, useState } from 'react'
import api from '../services/api'

const empty = { title: '', description: '', priority: 'medium', dueDate: '' }

export default function Todo() {
  const [tasks, setTasks] = useState([])
  const [form, setForm] = useState(empty)
  const [filter, setFilter] = useState('')
  const [error, setError] = useState('')

  const load = async () => {
    try { const { data } = await api.get('/tasks', { params: filter ? { status: filter } : {} }); setTasks(data) }
    catch (err) { setError(err.response?.data?.message || 'Could not load tasks') }
  }

  useEffect(() => { load() }, [filter])

  const add = async (event) => {
    event.preventDefault()
    if (!form.title.trim()) return
    try { await api.post('/tasks', form); setForm(empty); load() }
    catch (err) { setError(err.response?.data?.message || 'Could not add task') }
  }

  const toggle = async (task) => {
    await api.put(`/tasks/${task._id}`, { status: task.status === 'completed' ? 'pending' : 'completed' })
    load()
  }

  const remove = async (id) => { await api.delete(`/tasks/${id}`); load() }

  return <>
    <header className="page-header"><div><p>MANAGE</p><h1>Tasks</h1></div><select value={filter} onChange={(e) => setFilter(e.target.value)}><option value="">All</option><option value="pending">Pending</option><option value="completed">Completed</option></select></header>
    {error && <div className="error">{error}</div>}
    <form className="task-form" onSubmit={add}>
      <input placeholder="Task title" value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} />
      <input placeholder="Description" value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} />
      <select value={form.priority} onChange={(e) => setForm({...form, priority: e.target.value})}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select>
      <input type="date" value={form.dueDate} onChange={(e) => setForm({...form, dueDate: e.target.value})} />
      <button className="primary">Add task</button>
    </form>
    <section className="item-list">
      {tasks.map((task) => <article className="item-card" key={task._id}><button aria-label="Toggle task" className={`check ${task.status}`} onClick={() => toggle(task)}>✓</button><div className="item-info"><h3 className={task.status === 'completed' ? 'done' : ''}>{task.title}</h3><p>{task.description || 'No description'}</p></div><span className={`priority ${task.priority}`}>{task.priority}</span>{task.dueDate && <small>{new Date(task.dueDate).toLocaleDateString()}</small>}<button className="danger" onClick={() => remove(task._id)}>Delete</button></article>)}
      {!tasks.length && <p className="empty">No tasks found.</p>}
    </section>
  </>
}
