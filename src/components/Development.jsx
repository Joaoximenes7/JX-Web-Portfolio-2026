import { useNavigate } from 'react-router-dom'

const devAreas = [
  {
    title: 'Deployment',
    summary:
      'Mastering the deployment process through platforms like Netlify, Render, and Railway — building the confidence to take projects from local development to fully live, production-ready applications.',
    path: '/development/deployment',
  },
  {
    title: 'Docker & Kubernetes',
    summary:
      'Building on university-level exposure to Docker and working towards gaining solid hands-on experience with containerisation and orchestration — key tools in modern software development and deployment pipelines.',
    path: '/development/docker-kubernetes',
  },
  {
    title: 'Full-Stack Development',
    summary:
      'Expanding full-stack knowledge across a wider range of frameworks and libraries — from Next.js and Node.js to NestJS, Express, Django, and more — to build a well-rounded, versatile tech stack that demonstrates all-round software development ability.',
    path: '/development/full-stack',
  },
]

function Development() {
  const navigate = useNavigate()
  return (
    <section className="px-8 py-12 max-w-5xl mx-auto w-full">

      {/* Section heading */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 pb-4">Development</h2>
        <div className="h-px bg-gradient-to-r from-gray-400 via-gray-300 to-transparent" />
      </div>

      {/* Cards */}
      <div className="flex flex-col gap-4">
        {devAreas.map(({ title, summary, path }) => (
          <div
            key={title}
            onClick={() => navigate(path)}
            className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-md hover:ring-2 hover:ring-blue-400 cursor-pointer transition-all"
          >
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
              {title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">{summary}</p>
            <p className="text-xs text-gray-400 mt-3">Click to read more →</p>
          </div>
        ))}
      </div>

    </section>
  )
}

export default Development
