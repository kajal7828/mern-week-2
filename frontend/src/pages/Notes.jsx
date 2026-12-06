import { useEffect, useState } from 'react'
import api from '../services/api'

const empty = { title: '', content: '', category: 'General', tags: [], pinned: false }

export default function Notes() {
  const [notes, setNotes] = useState([])
  const [form, setForm] = useState(empty)
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')

  const load = async () => {
    try { const { data } = await api.get('/notes', { params: search ? { search } : {} }); setNotes(data) }
    catch (err) { setError(err.response?.data?.message || 'Could not load notes') }
  }

  useEffect(() => { const timer = setTimeout(load, 200); return () => clearTimeout(timer) }, [search])

  const add = async (event) => {
    event.preventDefault()
    try { await api.post('/notes', form); setForm(empty); load() }
    catch (err) { setError(err.response?.data?.message || 'Could not add note') }
  }

  const togglePin = async (note) => { await api.put(`/notes/${note._id}`, { pinned: !note.pinned }); load() }
  const remove = async (id) => { await api.delete(`/notes/${id}`); load() }

  return <>
    <header className="page-header"><div><p>LIBRARY</p><h1>Notes</h1></div><input className="search" placeholder="Search notes..." value={search} onChange={(e) => setSearch(e.target.value)} /></header>
    {error && <div className="error">{error}</div>}
    <form className="note-form" onSubmit={add}>
      <input placeholder="Note title" required value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} />
      <textarea placeholder="Write your note..." value={form.content} onChange={(e) => setForm({...form, content: e.target.value})} />
      <div><input placeholder="Category" value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} /><label><input type="checkbox" checked={form.pinned} onChange={(e) => setForm({...form, pinned: e.target.checked})} /> Pin note</label><button className="primary">Save note</button></div>
    </form>
    <section className="notes-grid">
      {notes.map((note) => <article className="note-card" key={note._id}><div className="note-head"><small>{note.category}</small><button onClick={() => togglePin(note)}>{note.pinned ? '★' : '☆'}</button></div><h3>{note.title}</h3><p>{note.content || 'No content'}</p><button className="danger" onClick={() => remove(note._id)}>Delete</button></article>)}
      {!notes.length && <p className="empty">No notes found.</p>}
    </section>
  </>
}
