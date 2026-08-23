import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios'

const FEATURES = [
  {
    icon: '🔍',
    title: 'Browse Jobs',
    desc: 'Filter hundreds of freelance projects by skill, category, and budget.',
    to: '/jobs',
    color: 'text-[#5B8DEF]',
    bg: 'bg-[#5B8DEF]/10',
  },
  {
    icon: '🤖',
    title: 'AI Job Matching',
    desc: 'Enter your skills and let AI find the jobs you are most likely to win.',
    to: '/ai-match',
    color: 'text-[#A78BFA]',
    bg: 'bg-[#A78BFA]/10',
    ai: true,
  },
  {
    icon: '✍️',
    title: 'AI Proposal Writer',
    desc: 'Generate a compelling, personalized proposal for any job in seconds.',
    to: '/ai-proposal',
    color: 'text-[#A78BFA]',
    bg: 'bg-[#A78BFA]/10',
    ai: true,
  },
  {
    icon: '📋',
    title: 'Post a Job',
    desc: 'Post your project and connect with skilled freelancers instantly.',
    to: '/post-job',
    color: 'text-[#4ADE80]',
    bg: 'bg-[#4ADE80]/10',
  },
]

export default function Home() {
  const [jobCount, setJobCount] = useState('...')

  useEffect(() => {
    axios.get('/api/jobs/seed/init').catch(() => {})
    axios.get('/api/jobs').then(r => setJobCount(r.data.length)).catch(() => setJobCount('500+'))
  }, [])

  return (
    <main>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-[#A78BFA]/10 border border-[#A78BFA]/20 text-[#A78BFA] text-xs font-semibold px-4 py-1.5 rounded-full mb-8">
          <span>✨</span> Powered by Claude AI
        </div>

        <h1 className="font-display font-extrabold text-5xl md:text-6xl leading-tight text-[#F1F5FF] mb-6">
          Find the Best Freelancers<br />
          <span className="bg-gradient-to-r from-[#5B8DEF] to-[#A78BFA] bg-clip-text text-transparent">
            Matched by AI
          </span>
        </h1>

        <p className="text-[#8892B0] text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Thailand's smartest freelance platform. Post jobs, discover talent,
          and let AI match you with the perfect opportunity.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/jobs" className="btn-primary px-8 py-3 text-base">
            Browse Jobs
          </Link>
          <Link to="/ai-match" className="btn-ai px-8 py-3 text-base">
            🤖 AI Match Me
          </Link>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-8 justify-center mt-16">
          {[
            { value: `${jobCount}`, label: 'Active Jobs' },
            { value: '10K+', label: 'Freelancers' },
            { value: '50K+', label: 'Projects Completed' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="font-display font-bold text-3xl text-[#F1F5FF]">{value}</p>
              <p className="text-[#8892B0] text-sm mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Cards */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="font-display font-bold text-2xl text-[#F1F5FF] mb-8 text-center">
          Everything you need to succeed
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map(({ icon, title, desc, to, color, bg, ai }) => (
            <Link key={to} to={to} className={`card hover:scale-[1.02] transition-all duration-200 group ${ai ? 'ai-glow hover:border-[#A78BFA]/40' : 'hover:border-[#5B8DEF]/40'}`}>
              <div className={`w-10 h-10 ${bg} rounded-lg flex items-center justify-center text-xl mb-4`}>
                {icon}
              </div>
              <h3 className={`font-display font-semibold text-base ${color} mb-2`}>{title}</h3>
              <p className="text-[#8892B0] text-sm leading-relaxed">{desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
