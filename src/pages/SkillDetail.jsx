import { useParams, useNavigate } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'
import AirVistaLogo from '../assets/AirVistaLogo.png'
import RestaurantBizLogo from '../assets/RestaurantBiz_Logo.png'
import SquadCreatorLogo from '../assets/JX_SquadCreator_Logo.png'
import BrogramLogo from '../assets/BROGRAM_logo.png'

const projectData = {
  airvista: { name: 'AirVista Airlines', logo: AirVistaLogo, path: '/projects/airvista' },
  restaurantbiz: { name: 'RestaurantBiz', logo: RestaurantBizLogo, path: '/projects/restaurantbiz' },
  squadcreator: { name: 'JX Squad Creator', logo: SquadCreatorLogo, path: '/projects/squadcreator' },
  brogram: { name: 'Brogram', logo: BrogramLogo, path: '/projects/brogram' },
}

const skillsData = {
  'html-css-js': {
    title: 'HTML / CSS / JavaScript',
    experience: `Quite experienced and comfortable with the core trio of web development. First introduced to HTML, CSS and JavaScript in first year of university studying Computing Technologies at Ulster University Belfast. Since then, used extensively across multiple full-stack projects for building, structuring, and styling user interfaces from the ground up.`,
    development: `Maintain a strong level of proficiency by consistently building projects and applying best practices. Always finding and learning new things within this area — whether that is modern CSS features, new JavaScript APIs, or accessibility standards.`,
    projects: ['airvista', 'restaurantbiz', 'squadcreator', 'brogram'],
  },
  'typescript': {
    title: 'TypeScript',
    experience: `Comfortable working with TypeScript, having been introduced to it during university studies at Ulster University Belfast studying Computing Technologies. Used it to bring type safety and better developer tooling to JavaScript-based projects, particularly within Angular development.`,
    development: `Keep proficiency sharp by using TypeScript in frontend projects and staying up to date with new language features, strict typing patterns, and evolving best practices.`,
    projects: ['restaurantbiz'],
  },
  'react': {
    title: 'React',
    experience: `Quite experienced with React, having used it as the primary frontend framework across several projects. First picked it up during university studies at Ulster University Belfast and have since built full-stack applications with it — including a final year project — working with hooks, component architecture, and state management.`,
    development: `Continuously maintain and improve React skills by building projects, exploring hooks, and keeping up with the React ecosystem including tooling such as Vite.`,
    projects: ['airvista', 'squadcreator', 'brogram'],
  },
  'angular': {
    title: 'Angular',
    experience: `Comfortable with Angular, having used it to build a full-stack web application during university studies at Ulster University Belfast studying Computing Technologies. Gained hands-on experience with Angular's component architecture, services, routing, and TypeScript integration throughout the project.`,
    development: `Keep up to date with Angular's evolving ecosystem and continue applying it in full-stack development contexts, exploring new patterns and features as the framework grows.`,
    projects: ['restaurantbiz'],
  },
  'java': {
    title: 'Java',
    experience: `Quite experienced with Java — one of the first programming languages studied in depth at Ulster University Belfast studying Computing Technologies. Used extensively throughout university for backend development, object-oriented programming, and building RESTful APIs with Spring Boot.`,
    development: `Maintain a solid level of proficiency and continue to explore Java's broader ecosystem including Spring Boot, REST API design, and backend architecture patterns.`,
    projects: ['squadcreator'],
  },
  'python': {
    title: 'Python',
    experience: `Highly experienced with Python across 4–5 years of use. First introduced at Ulster University Belfast studying Computing Technologies and have since used it extensively for backend development, scripting, and building RESTful APIs with Flask across multiple full-stack projects.`,
    development: `Consistently use Python across projects and continue to explore new libraries, frameworks, and best practices — keeping skills sharp through regular hands-on development.`,
    projects: ['airvista', 'restaurantbiz'],
  },
  'mongodb': {
    title: 'MongoDB',
    experience: `Comfortable working with MongoDB as a NoSQL database solution. Introduced to it during university at Ulster University Belfast studying Computing Technologies, and have since used it as the database layer in multiple full-stack projects — working with collections, documents, and querying via PyMongo.`,
    development: `Continue to develop skills in database design, indexing, and working with MongoDB in cloud environments such as MongoDB Atlas, exploring best practices for scalable data architecture.`,
    projects: ['airvista', 'restaurantbiz'],
  },
  'mysql': {
    title: 'MySQL',
    experience: `Comfortable with MySQL as a relational database management system. Introduced to it during university studies at Ulster University Belfast studying Computing Technologies. Used for designing schemas, writing queries, and integrating with backend APIs in full-stack projects.`,
    development: `Looking to further use MySQL in personal projects and continue improving proficiency — building confidence with more complex queries, schema design, and integrating it effectively within full-stack applications.`,
    projects: ['squadcreator'],
  },
  'spring-boot': {
    title: 'Spring Boot',
    experience: `Picked up Spring Boot independently outside of university, using it to build the backend for JX Squad Creator — a full-stack football squad builder application. Self-taught through documentation and hands-on development, building RESTful APIs and integrating with a MySQL database.`,
    development: `Looking to improve further and get more comfortable and familiar with the Spring Boot framework. Plan to use it in future projects, deepening knowledge of its broader ecosystem including security, data persistence, and production-ready application patterns.`,
    projects: ['squadcreator'],
  },
  'plc': {
    title: 'PLC / Ladder Logic',
    experience: `Gained practical, hands-on industry experience with PLC programming and Ladder Logic during a placement year working as a PLC Systems/Software Engineer. Worked with industrial automation systems, programming and commissioning PLC-controlled machinery in a real production environment.`,
    development: `Continue to build on this practical industry experience, applying engineering problem-solving skills to automation and control systems challenges — bridging the gap between software development and industrial engineering.`,
    projects: [],
  },
}

function SkillDetail() {
  const { skillId } = useParams()
  const navigate = useNavigate()
  const skill = skillsData[skillId]

  if (!skill) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-gray-500 text-lg">Skill not found.</p>
      </div>
    )
  }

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
        <h1 className="text-4xl font-bold text-gray-900 mb-10">{skill.title}</h1>

        {/* Experience */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-1">Experience</h2>
          <div className="h-px bg-gradient-to-r from-gray-400 via-gray-300 to-transparent mb-4" />
          <p className="text-gray-600 leading-relaxed">{skill.experience}</p>
        </div>

        {/* Development */}
        <div className="mb-10">
          <h2 className="text-xl font-semibold text-gray-800 mb-1">Development</h2>
          <div className="h-px bg-gradient-to-r from-gray-400 via-gray-300 to-transparent mb-4" />
          <p className="text-gray-600 leading-relaxed">{skill.development}</p>
        </div>

        {/* Related Projects */}
        {skill.projects.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-1">Related Projects</h2>
            <div className="h-px bg-gradient-to-r from-gray-400 via-gray-300 to-transparent mb-6" />
            <div className="flex flex-wrap gap-4">
              {skill.projects.map((key) => {
                const project = projectData[key]
                return (
                  <div
                    key={key}
                    onClick={() => navigate(project.path)}
                    className="flex flex-col items-center gap-3 bg-white rounded-xl p-5 shadow-sm hover:shadow-md cursor-pointer hover:ring-2 hover:ring-blue-400 transition-all w-36"
                  >
                    <img
                      src={project.logo}
                      alt={project.name}
                      className="w-16 h-16 object-contain rounded-lg"
                    />
                    <span className="text-xs font-semibold text-gray-700 text-center leading-tight">
                      {project.name}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default SkillDetail
