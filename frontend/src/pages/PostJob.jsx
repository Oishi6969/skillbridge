import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const CATEGORIES = ['Web Development', 'Data Science', 'Mobile Development', 'Design', 'DevOps', 'Other']

const INITIAL = {
  title: '', description: '', skills_required: '', budget: '',
  budget_type: 'fixed', category: 'Web Development', duration: '', client_name: '',
}

export default function PostJob() {
  const [form, setForm] = useState(INITIAL)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const navigate = useNavigate()

  const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = async () => {
    if (!form.title || !form.description || !form.skills_required || !form.client_name) {
      alert('Please fill in all required fields')
      return
    }
    setLoading(true)
    try {
      await axios.post('/api/jobs', { ...form, budget: form.budget ? Number(form.budget) : null })
      setSuccess(true)
      setTimeout(() => navigate('/jobs'), 2000)
    } catch {
      alert('Error posting job. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <div className="text-5xl mb-4">🎉</div>
        <h2 className="font-display font-bold text-2xl text-[#F1F5FF] mb-2">Job Posted!</h2>
        <p className="text-[#8892B0]">Redirecting to jobs page...</p>
      </div>
    )
  }

  return (
    <main className="max-w-2xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="font-display font-bold text-3xl text-[#F1F5FF] mb-2">Post a Job</h1>
        <p className="text-[#8892B0]">Connect with skilled freelancers for your project</p>
      </div>

      <div className="card flex flex-col gap-5">
        <div>
          <label className="label">Job Title *</label>
          <input className="input" placeholder="e.g. Full Stack Web Developer" value={form.title} onChange={set('title')} />
        </div>

        <div>
          <label className="label">Description *</label>
          <textarea className="input min-h-[120px] resize-none" placeholder="Describe the project, goals, and requirements..." value={form.description} onChange={set('description')} />
        </div>

        <div>
          <label className="label">Required Skills * <span className="text-[#8892B0] font-normal">(comma-separated)</span></label>
          <input className="input" placeholder="e.g. React, Node.js, PostgreSQL, REST API" value={form.skills_required} onChange={set('skills_required')} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Category *</label>
            <select className="input" value={form.category} onChange={set('category')}>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Duration</label>
            <input className="input" placeholder="e.g. 2-3 months, Ongoing" value={form.duration} onChange={set('duration')} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Budget (฿)</label>
            <input type="number" className="input" placeholder="e.g. 50000" value={form.budget} onChange={set('budget')} />
          </div>
          <div>
            <label className="label">Budget Type</label>
            <select className="input" value={form.budget_type} onChange={set('budget_type')}>
              <option value="fixed">Fixed Price</option>
              <option value="hourly">Hourly Rate</option>
            </select>
          </div>
        </div>

        <div>
          <label className="label">Your Name / Company *</label>
          <input className="input" placeholder="e.g. TechStartup Co." value={form.client_name} onChange={set('client_name')} />
        </div>

        <button onClick={handleSubmit} disabled={loading} className="btn-primary py-3 text-base mt-2">
          {loading ? 'Posting...' : 'Post Job'}
        </button>
      </div>
    </main>
  )
}
