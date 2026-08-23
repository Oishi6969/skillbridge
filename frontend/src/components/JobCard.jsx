import { useNavigate } from 'react-router-dom'

const CATEGORY_COLORS = {
  'Web Development': 'text-[#5B8DEF] bg-[#5B8DEF]/10',
  'Data Science': 'text-[#4ADE80] bg-[#4ADE80]/10',
  'Mobile Development': 'text-[#F59E0B] bg-[#F59E0B]/10',
  'Design': 'text-[#EC4899] bg-[#EC4899]/10',
  'DevOps': 'text-[#A78BFA] bg-[#A78BFA]/10',
}

export default function JobCard({ job, matchScore, matchReason, skillGaps, onWriteProposal }) {
  const navigate = useNavigate()
  const skills = job.skills_required.split(',').map(s => s.trim())
  const colorClass = CATEGORY_COLORS[job.category] || 'text-[#8892B0] bg-[#8892B0]/10'

  const handleWriteProposal = () => {
    navigate('/ai-proposal', {
      state: {
        jobTitle: job.title,
        jobDescription: job.description,
      }
    })
  }

  return (
    <div className={`card hover:border-[#5B8DEF]/40 transition-all duration-200 flex flex-col gap-4 ${matchScore ? 'border-[#A78BFA]/30' : ''}`}>
      {/* Match Score Badge */}
      {matchScore && (
        <div className="flex items-center gap-2">
          <div className={`text-xs font-semibold px-3 py-1 rounded-full ${
            matchScore >= 80 ? 'bg-[#4ADE80]/20 text-[#4ADE80]' :
            matchScore >= 60 ? 'bg-[#F59E0B]/20 text-[#F59E0B]' :
            'bg-[#8892B0]/20 text-[#8892B0]'
          }`}>
            {matchScore}% Match
          </div>
          <span className="text-xs text-[#A78BFA]">✨ AI Matched</span>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${colorClass}`}>
            {job.category}
          </span>
          <h3 className="font-display font-semibold text-[#F1F5FF] text-lg mt-2 leading-tight">
            {job.title}
          </h3>
          <p className="text-[#8892B0] text-sm mt-1">by {job.client_name}</p>
        </div>
        {job.budget && (
          <div className="text-right shrink-0">
            <p className="text-[#5B8DEF] font-semibold text-lg">
              ฿{job.budget.toLocaleString()}
            </p>
            <p className="text-[#8892B0] text-xs">{job.budget_type}</p>
          </div>
        )}
      </div>

      {/* Description */}
      <p className="text-[#8892B0] text-sm leading-relaxed line-clamp-2">
        {job.description}
      </p>

      {/* Match Reason */}
      {matchReason && (
        <div className="bg-[#A78BFA]/10 border border-[#A78BFA]/20 rounded-lg p-3">
          <p className="text-xs text-[#A78BFA] font-medium mb-1">Why this matches you</p>
          <p className="text-sm text-[#C4B5FD] leading-relaxed">{matchReason}</p>
          {skillGaps && skillGaps !== 'None' && skillGaps !== 'None - you have all required skills' && (
            <p className="text-xs text-[#8892B0] mt-2">
              <span className="text-[#F59E0B]">To learn: </span>{skillGaps}
            </p>
          )}
        </div>
      )}

      {/* Skills */}
      <div className="flex flex-wrap gap-2">
        {skills.slice(0, 5).map(skill => (
          <span key={skill} className="skill-chip">{skill}</span>
        ))}
        {skills.length > 5 && (
          <span className="skill-chip text-[#5B8DEF]">+{skills.length - 5} more</span>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-[#1E2640]">
        <span className="text-xs text-[#8892B0]">⏱ {job.duration || 'Flexible'}</span>
        <button onClick={handleWriteProposal} className="btn-ai text-xs py-1.5 px-3">
          ✍️ Write Proposal
        </button>
      </div>
    </div>
  )
}
