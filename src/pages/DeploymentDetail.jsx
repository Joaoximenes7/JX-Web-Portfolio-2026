import { useNavigate } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'
import { SiNetlify, SiRender, SiRailway } from 'react-icons/si'

const platforms = [
  {
    icon: <SiNetlify className="text-teal-500 text-4xl" />,
    name: 'Netlify',
    status: 'Proficient',
    statusColor: 'text-green-600',
    description:
      'Currently using Netlify to host frontend applications. Comfortable with continuous deployment from GitHub, configuring redirect rules for React Router, and managing environment settings.',
  },
  {
    icon: <SiRender className="text-indigo-500 text-4xl" />,
    name: 'Render',
    status: 'Learning',
    statusColor: 'text-blue-500',
    description:
      'Using Render to deploy backend services including Flask APIs. Currently working through the deployment pipeline — configuring start commands, environment variables, and connecting to cloud databases.',
  },
  {
    icon: <SiRailway className="text-gray-800 text-4xl" />,
    name: 'Railway',
    status: 'Exploring',
    statusColor: 'text-yellow-600',
    description:
      'Exploring Railway as a platform for hosting databases and backend services. Looking to use it for MySQL deployments and full-stack project pipelines in the near future.',
  },
]

function DeploymentDetail() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <div className="max-w-3xl mx-auto px-6 py-12">

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-10 transition-colors"
        >
          <FaArrowLeft />
          Back
        </button>

        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-900 mb-10">Deployment</h1>

        {/* Overview */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-1">Overview</h2>
          <div className="h-px bg-gradient-to-r from-gray-400 via-gray-300 to-transparent mb-4" />
          <p className="text-gray-600 leading-relaxed">
            Deployment is an area I am actively learning and improving in. Taking a project from a local
            development environment to a fully live, production-ready application is a key skill for any
            software engineer, and it is something I am committed to getting confident with. I have already
            gained solid experience with Netlify for frontend deployment, and I am currently working through
            deploying full-stack applications — including backend APIs and cloud databases — using Render and
            exploring Railway for future projects.
          </p>
        </div>

        {/* Platforms */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-1">Platforms</h2>
          <div className="h-px bg-gradient-to-r from-gray-400 via-gray-300 to-transparent mb-6" />
          <div className="flex flex-col gap-4">
            {platforms.map(({ icon, name, status, statusColor, description }) => (
              <div key={name} className="bg-white rounded-xl p-6 shadow-sm flex gap-5 items-start">
                <div className="mt-1 shrink-0">{icon}</div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-lg font-bold text-gray-900">{name}</h3>
                    <span className={`text-xs font-semibold ${statusColor}`}>{status}</span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Goals */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-1">Goals</h2>
          <div className="h-px bg-gradient-to-r from-gray-400 via-gray-300 to-transparent mb-4" />
          <p className="text-gray-600 leading-relaxed">
            The goal is to be fully comfortable deploying complete full-stack applications end-to-end —
            frontend, backend, and database — across multiple platforms. This includes understanding
            environment configuration, connecting services securely, and ensuring applications run
            reliably in production. Deployment is no longer something to leave until the end; it is part
            of how I want to build from the start.
          </p>
        </div>

      </div>
    </div>
  )
}

export default DeploymentDetail
