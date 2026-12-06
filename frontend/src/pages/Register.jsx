import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    try {
      const { data } = await api.post('/auth/register', form)
      localStorage.setItem('taskflow_token', data.token)
      localStorage.setItem('taskflow_user', JSON.stringify(data.user))
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to register')
    }
  }

  return <div className="auth-page"><form className="auth-card" onSubmit={submit}>
    <h1>Create account</h1><p>Start organizing tasks and notes.</p>
    {error && <div className="error">{error}</div>}
    <label>Name<input required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} /></label>
    <label>Email<input type="email" required value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} /></label>
    <label>Password<input type="password" minLength="6" required value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} /></label>
    <button className="primary">Register</button>
    <p>Already have account? <Link to="/login">Login</Link></p>
  </form></div>
}
