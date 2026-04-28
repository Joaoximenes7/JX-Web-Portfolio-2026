import { useNavigate } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'
import { SiDocker, SiKubernetes } from 'react-icons/si'

const tools = [
  {
    icon: <SiDocker className="text-blue-500 text-4xl" />,
    name: 'Docker',
    status: 'Basic Proficiency',
    statusColor: 'text-green-600',
    description:
      'Gained exposure to Docker at university level, understanding how to containerise applications, write Dockerfiles, and work with images and containers. Have a foundational grasp of how Docker fits into modern development and deployment workflows.',
  },
  {
    icon: <SiKubernetes className="text-blue-600 text-4xl" />,
    name: 'Kubernetes',
    status: 'Exploring',
    statusColor: 'text-yellow-600',
    description:
      'Have not yet used Kubernetes hands-on, but understand its role in software development — orchestrating containerised applications at scale, managing deployments, scaling services, and ensuring reliability in production environments. Keen to gain solid, practical exposure to it.',
  },
]

function DockerKubernetesDetail() {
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
        <h1 className="text-4xl font-bold text-gray-900 mb-10">Docker & Kubernetes</h1>

        {/* Overview */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-1">Overview</h2>
          <div className="h-px bg-gradient-to-r from-gray-400 via-gray-300 to-transparent mb-4" />
          <p className="text-gray-600 leading-relaxed">
            Containerisation and orchestration are fundamental skills in modern software engineering.
            I was first introduced to Docker at university level and developed a basic working understanding
            of how containerised environments operate. Kubernetes is an area I have not yet had hands-on
            experience with, but I understand its significance — how it sits above Docker to manage,
            scale, and orchestrate containers in production at scale. Gaining good exposure to both is
            a clear development goal as I grow as a software engineer.
          </p>
        </div>

        {/* Tools */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-1">Tools</h2>
          <div className="h-px bg-gradient-to-r from-gray-400 via-gray-300 to-transparent mb-6" />
          <div className="flex flex-col gap-4">
            {tools.map(({ icon, name, status, statusColor, description }) => (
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
            The aim is to go beyond university-level exposure and build genuine, hands-on confidence
            with Docker — containerising personal projects and integrating it into deployment pipelines.
            From there, the goal is to gain meaningful experience with Kubernetes, understanding how to
            deploy, manage, and scale containerised applications in real environments. These are tools
            that appear consistently across the industry and are ones I am actively working towards
            becoming proficient in.
          </p>
        </div>

      </div>
    </div>
  )
}

export default DockerKubernetesDetail
