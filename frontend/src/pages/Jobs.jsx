import { useEffect, useState } from 'react'
import axios from 'axios'
import JobCard from '../components/JobCard'

const CATEGORIES = ['All', 'Web Development', 'Data Science', 'Mobile Development', 'Design', 'DevOps']

export default function Jobs() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const fetchJobs = async () => {
    setLoading(true)
    try {
      const params = {}
      if (search) params.search = search
      if (category !== 'All') params.category = category
      const { data } = await axios.get('/api/jobs', { params })
      setJobs(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchJobs() }, [category])

  const handleSearch = (e) => {
    e.preventDefault()
    fetchJobs()
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="font-display font-bold text-3xl text-[#F1F5FF] mb-2">Browse Jobs</h1>
        <p className="text-[#8892B0]">{jobs.length} open positions available</p>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="flex gap-3 mb-6">
        <input
          className="input flex-1"
          placeholder="Search by title, skill, or keyword..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button type="submit" className="btn-primary px-6">Search</button>
      </form>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`text-sm px-4 py-1.5 rounded-full border transition-all duration-200 ${
              category === cat
                ? 'bg-[#5B8DEF] border-[#5B8DEF] text-white font-semibold'
                : 'border-[#1E2640] text-[#8892B0] hover:border-[#5B8DEF] hover:text-[#5B8DEF]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Job Grid */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card animate-pulse h-64 bg-[#141829]" />
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <div className="text-center py-20 text-[#8892B0]">
          <p className="text-4xl mb-4">🔍</p>
          <p className="text-lg font-medium">No jobs found</p>
          <p className="text-sm mt-2">Try a different search or category</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {jobs.map(job => <JobCard key={job.id} job={job} />)}
        </div>
      )}
    </main>
  )
}
