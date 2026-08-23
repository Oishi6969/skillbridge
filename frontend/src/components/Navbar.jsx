import { Link, useLocation } from 'react-router-dom'

const links = [
  { to: '/jobs', label: 'Browse Jobs' },
  { to: '/ai-match', label: '🤖 AI Match', ai: true },
  { to: '/ai-proposal', label: '✍️ AI Proposal', ai: true },
]

export default function Navbar() {
  const { pathname } = useLocation()

  return (
    <nav className="border-b border-[#1E2640] bg-[#0B0F1A]/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#5B8DEF] to-[#A78BFA] flex items-center justify-center text-white font-bold text-sm">
            SB
          </div>
          <span className="font-display font-700 text-[#F1F5FF] text-lg tracking-tight">
            Skill<span className="text-[#5B8DEF]">Bridge</span>
          </span>
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map(({ to, label, ai }) => (
            <Link
              key={to}
              to={to}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                pathname === to
                  ? ai
                    ? 'bg-[#A78BFA]/20 text-[#A78BFA]'
                    : 'bg-[#5B8DEF]/20 text-[#5B8DEF]'
                  : ai
                  ? 'text-[#8892B0] hover:text-[#A78BFA] hover:bg-[#A78BFA]/10'
                  : 'text-[#8892B0] hover:text-[#F1F5FF] hover:bg-[#141829]'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <Link to="/post-job" className="btn-primary text-sm py-2">
          Post a Job
        </Link>
      </div>
    </nav>
  )
}
