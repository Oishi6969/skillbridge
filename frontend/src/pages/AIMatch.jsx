import { useState } from 'react'
import axios from 'axios'
import JobCard from '../components/JobCard'

export default function AIMatch() {
  const [skills, setSkills] = useState('')
  const [experience, setExperience] = useState('')
  const [matches, setMatches] = useState([])
  const [loading, setLoading] = useState(false)
  const [analyzed, setAnalyzed] = useState('')

  const handleMatch = async () => {
    if (!skills.trim()) return
    setLoading(true)
    setMatches([])
    try {
      const { data } = await axios.post('/api/ai/match', { skills, experience })
      setMatches(data.matches)
      setAnalyzed(data.skills_analyzed)
    } catch (err) {
      alert('Error analyzing skills. Please check that the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="max-w-4xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 bg-[#A78BFA]/10 border border-[#A78BFA]/20 text-[#A78BFA] text-xs font-semibold px-4 py-1.5 rounded-full mb-4">
          ✨ AI-Powered
        </div>
        <h1 className="font-display font-bold text-3xl text-[#F1F5FF] mb-2">AI Job Matching</h1>
        <p className="text-[#8892B0]">Enter your skills and let Claude AI find your top 3 best-fit jobs</p>
      </div>

      {/* Input Card */}
      <div className="card ai-glow border-[#A78BFA]/20 mb-8">
        <div className="mb-4">
          <label className="label">Your Skills *</label>
          <textarea
            className="input min-h-[100px] resize-none"
            placeholder="e.g. Python, React, SQL, REST APIs, Node.js, Git, Docker..."
            value={skills}
            onChange={e => setSkills(e.target.value)}
          />
        </div>
        <div className="mb-5">
          <label className="label">Experience Summary <span className="text-[#8892B0] font-normal">(optional — helps AI match better)</span></label>
          <textarea
            className="input min-h-[80px] resize-none"
            placeholder="e.g. 2 years of web development, built 3 full-stack apps, comfortable with Agile..."
            value={experience}
            onChange={e => setExperience(e.target.value)}
          />
        </div>
        <button
          onClick={handleMatch}
          disabled={loading || !skills.trim()}
          className="btn-ai w-full py-3 text-base disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="animate-spin">⟳</span> Analyzing your skills...
            </span>
          ) : '🤖 Find My Best Matches'}
        </button>
      </div>

      {/* Results */}
      {loading && (
        <div className="text-center py-12">
          <div className="text-5xl mb-4 animate-pulse">🤖</div>
          <p className="text-[#A78BFA] font-medium">Claude AI is analyzing your skills...</p>
          <p className="text-[#8892B0] text-sm mt-2">Matching against all available jobs</p>
        </div>
      )}

      {!loading && matches.length > 0 && (
        <div>
          <div className="flex items-center gap-3 mb-6">
            <h2 className="font-display font-bold text-xl text-[#F1F5FF]">Your Top Matches</h2>
            <span className="text-xs bg-[#A78BFA]/20 text-[#A78BFA] px-2.5 py-1 rounded-full font-medium">
              {matches.length} results
            </span>
          </div>
          <div className="flex flex-col gap-4">
            {matches.map(({ job, match_score, match_reason, skill_gaps }) => (
              <JobCard
                key={job.id}
                job={job}
                matchScore={match_score}
                matchReason={match_reason}
                skillGaps={skill_gaps}
              />
            ))}
          </div>
        </div>
      )}

      {!loading && analyzed && matches.length === 0 && (
        <div className="text-center py-12 text-[#8892B0]">
          <p className="text-4xl mb-4">🔍</p>
          <p>No matches found. Try adding more skills.</p>
        </div>
      )}

      {/* Example Skills */}
      {!analyzed && !loading && (
        <div className="mt-4">
          <p className="text-[#8892B0] text-sm mb-3">Try with example skills:</p>
          <div className="flex flex-wrap gap-2">
            {[
              'Python, SQL, Pandas, Machine Learning',
              'React, JavaScript, CSS, REST API',
              'Docker, AWS, Kubernetes, CI/CD',
            ].map(example => (
              <button
                key={example}
                onClick={() => setSkills(example)}
                className="text-xs border border-[#1E2640] hover:border-[#A78BFA] text-[#8892B0] hover:text-[#A78BFA] px-3 py-1.5 rounded-full transition-all"
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      )}
    </main>
  )
}
