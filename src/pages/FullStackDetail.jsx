import { useNavigate } from 'react-router-dom'
import { FaArrowLeft, FaNodeJs } from 'react-icons/fa'
import {
  SiNextdotjs,
  SiExpress,
  SiNestjs,
  SiDjango,
  SiGraphql,
  SiRedux,
  SiPrisma,
  SiFirebase,
  SiSupabase,
  SiTailwindcss,
} from 'react-icons/si'

const frameworks = [
  {
    icon: <SiNextdotjs className="text-gray-900 text-3xl" />,
    name: 'Next.js',
    category: 'Frontend / Full-Stack',
    description:
      'React-based framework with server-side rendering, static generation, and a built-in API layer. A natural next step given existing React experience — widely used in production-grade web applications.',
  },
  {
    icon: <FaNodeJs className="text-green-600 text-3xl" />,
    name: 'Node.js',
    category: 'Backend / Runtime',
    description:
      'JavaScript runtime for building fast, scalable backend services. A core skill for any full-stack JavaScript developer and the foundation for frameworks like Express and NestJS.',
  },
  {
    icon: <SiExpress className="text-gray-700 text-3xl" />,
    name: 'Express',
    category: 'Backend Framework',
    description:
      'Minimal and flexible Node.js web application framework for building RESTful APIs quickly. A fundamental tool in the Node.js ecosystem and widely used across the industry.',
  },
  {
    icon: <SiNestjs className="text-red-600 text-3xl" />,
    name: 'NestJS',
    category: 'Backend Framework',
    description:
      'Structured, TypeScript-first Node.js framework inspired by Angular. Brings strong architecture patterns to backend development and is increasingly popular in enterprise applications.',
  },
  {
    icon: <SiDjango className="text-green-800 text-3xl" />,
    name: 'Django',
    category: 'Backend Framework',
    description:
      'Python web framework with a batteries-included philosophy — authentication, ORM, admin panel, and more out of the box. A strong complement to existing Python skills.',
  },
  {
    icon: <SiGraphql className="text-pink-600 text-3xl" />,
    name: 'GraphQL',
    category: 'API / Query Language',
    description:
      'A flexible query language for APIs that allows clients to request exactly the data they need. Increasingly adopted as an alternative to REST in modern full-stack applications.',
  },
  {
    icon: <SiRedux className="text-purple-600 text-3xl" />,
    name: 'Redux',
    category: 'State Management',
    description:
      'Predictable state management library for JavaScript applications. Valuable for managing complex application state in larger React projects.',
  },
  {
    icon: <SiPrisma className="text-indigo-700 text-3xl" />,
    name: 'Prisma',
    category: 'ORM / Database Toolkit',
    description:
      'Modern TypeScript ORM for working with relational databases. Simplifies database access, migrations, and schema management — great for use alongside Node.js backends.',
  },
  {
    icon: <SiFirebase className="text-yellow-500 text-3xl" />,
    name: 'Firebase',
    category: 'Backend-as-a-Service',
    description:
      'Google\'s platform for real-time databases, authentication, and hosting. Widely used for rapid full-stack development without needing to manage a backend server.',
  },
  {
    icon: <SiSupabase className="text-emerald-500 text-3xl" />,
    name: 'Supabase',
    category: 'Backend-as-a-Service',
    description:
      'Open-source Firebase alternative built on PostgreSQL. Offers real-time database, authentication, and storage — a modern and popular choice for full-stack applications.',
  },
  {
    icon: <SiTailwindcss className="text-cyan-500 text-3xl" />,
    name: 'Tailwind CSS',
    category: 'Styling',
    description:
      'Utility-first CSS framework already in active use across current projects. Continuing to deepen proficiency and explore its full capabilities for building polished, responsive UIs.',
  },
]

function FullStackDetail() {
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
        <h1 className="text-4xl font-bold text-gray-900 mb-10">Full-Stack Development</h1>

        {/* Overview */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-1">Overview</h2>
          <div className="h-px bg-gradient-to-r from-gray-400 via-gray-300 to-transparent mb-4" />
          <p className="text-gray-600 leading-relaxed">
            Having built a solid foundation across React, Flask, Spring Boot, Angular, and both SQL and
            NoSQL databases, the next step is to broaden that full-stack knowledge significantly. The goal
            is to work with a wider range of frameworks and libraries — both frontend and backend — to become
            a versatile, well-rounded developer with a strong personal tech stack. Rather than being tied to
            one language or framework, I want to gain genuine exposure across the ecosystem, understand when
            to use each tool, and be able to pick up new technologies quickly. This is about building the
            kind of all-round ability that makes a software developer genuinely adaptable and employable
            across a wide range of projects and teams.
          </p>
        </div>

        {/* Frameworks */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-1">Frameworks & Libraries to Explore</h2>
          <div className="h-px bg-gradient-to-r from-gray-400 via-gray-300 to-transparent mb-6" />
          <div className="flex flex-col gap-4">
            {frameworks.map(({ icon, name, category, description }) => (
              <div key={name} className="bg-white rounded-xl p-5 shadow-sm flex gap-4 items-start">
                <div className="mt-1 shrink-0">{icon}</div>
                <div>
                  <div className="flex items-center gap-3 mb-1 flex-wrap">
                    <h3 className="text-base font-bold text-gray-900">{name}</h3>
                    <span className="text-xs text-gray-400 font-medium">{category}</span>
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
            The goal is not to work through every framework on this list, but to be ready to. Whether driven
            by a personal project idea, a professional opportunity, or a team requirement — the aim is to be
            the kind of developer who can pick up a new framework or library, gain proficiency in it, and
            deliver with it. Open to learning and experiencing any of these based on whatever the need calls
            for, and committed to continuing to grow that adaptability over time.
          </p>
        </div>

      </div>
    </div>
  )
}

export default FullStackDetail
