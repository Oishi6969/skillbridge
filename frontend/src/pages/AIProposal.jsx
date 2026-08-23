import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import axios from 'axios'

export default function AIProposal() {
  const location = useLocation()
  const [form, setForm] = useState({
    job_title: '',
    job_description: '',
    freelancer_skills: '',
    freelancer_experience: '',
  })
  const [proposal, setProposal] = useState('')
  const [wordCount, setWordCount] = useState(0)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (location.state?.jobTitle) {
      setForm(prev => ({
        ...prev,
        job_title: location.state.jobTitle,
        job_description: location.state.jobDescription || '',
      }))
    }
  }, [location.state])

  const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }))

  const handleGenerate = async () => {
    if (!form.job_title || !form.job_description || !form.freelancer_skills) {
      alert('Please fill in Job Title, Description, and your Skills')
      return
    }
    setLoading(true)
    setProposal('')
    try {
      const { data } = await axios.post('/api/ai/proposal', form)
      setProposal(data.proposal)
      setWordCount(data.word_count)
    } catch {
      alert('Error generating proposal. Please check that the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(proposal)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="max-w-4xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 bg-[#A78BFA]/10 border border-[#A78BFA]/20 text-[#A78BFA] text-xs font-semibold px-4 py-1.5 rounded-full mb-4">
          ✨ AI-Powered
        </div>
        <h1 className="font-display font-bold text-3xl text-[#F1F5FF] mb-2">AI Proposal Writer</h1>
        <p className="text-[#8892B0]">Generate a compelling, personalized proposal that wins clients</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Input */}
        <div className="card ai-glow border-[#A78BFA]/20 flex flex-col gap-4">
          <h2 className="font-display font-semibold text-[#F1F5FF]">Job Details</h2>

          <div>
            <label className="label">Job Title *</label>
            <input className="input" placeholder="e.g. Full Stack Web Developer" value={form.job_title} onChange={set('job_title')} />
          </div>

          <div>
            <label className="label">Job Description *</label>
            <textarea className="input min-h-[100px] resize-none" placeholder="Paste the job description here..." value={form.job_description} onChange={set('job_description')} />
          </div>

          <h2 className="font-display font-semibold text-[#F1F5FF] pt-2 border-t border-[#1E2640]">Your Profile</h2>

          <div>
            <label className="label">Your Skills *</label>
            <input className="input" placeholder="e.g. React, Node.js, Python, SQL" value={form.freelancer_skills} onChange={set('freelancer_skills')} />
          </div>

          <div>
            <label className="label">Experience <span className="text-[#8892B0] font-normal">(optional)</span></label>
            <textarea className="input min-h-[80px] resize-none" placeholder="Briefly describe relevant experience or past projects..." value={form.freelancer_experience} onChange={set('freelancer_experience')} />
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="btn-ai w-full py-3 text-base mt-auto disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="animate-spin">⟳</span> Writing your proposal...
              </span>
            ) : '✍️ Generate Proposal'}
          </button>
        </div>

        {/* Output */}
        <div className="card border-[#1E2640] flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-[#F1F5FF]">Generated Proposal</h2>
            {proposal && (
              <div className="flex items-center gap-3">
                <span className="text-xs text-[#8892B0]">{wordCount} words</span>
                <button onClick={handleCopy} className="btn-ghost text-xs py-1 px-3">
                  {copied ? '✅ Copied!' : '📋 Copy'}
                </button>
              </div>
            )}
          </div>

          {loading && (
            <div className="flex-1 flex items-center justify-center py-12">
              <div className="text-center">
                <div className="text-4xl mb-3 animate-pulse">✍️</div>
                <p className="text-[#A78BFA] font-medium">Claude is writing...</p>
                <p className="text-[#8892B0] text-sm mt-1">Crafting a personalized proposal</p>
              </div>
            </div>
          )}

          {!loading && proposal && (
            <div className="flex-1 bg-[#0B0F1A] border border-[#1E2640] rounded-lg p-4 overflow-auto">
              <p className="text-[#F1F5FF] text-sm leading-relaxed whitespace-pre-wrap">{proposal}</p>
            </div>
          )}

          {!loading && !proposal && (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center text-[#8892B0]">
                <p className="text-4xl mb-3">📝</p>
                <p className="font-medium">Your proposal will appear here</p>
                <p className="text-sm mt-1">Fill in the details and click Generate</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
