import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Jobs from './pages/Jobs'
import PostJob from './pages/PostJob'
import AIMatch from './pages/AIMatch'
import AIProposal from './pages/AIProposal'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0F1A] text-[#F1F5FF]">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/post-job" element={<PostJob />} />
        <Route path="/ai-match" element={<AIMatch />} />
        <Route path="/ai-proposal" element={<AIProposal />} />
      </Routes>
    </div>
  )
}
