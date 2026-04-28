import { useNavigate } from 'react-router-dom'
import { FaHtml5, FaCss3Alt, FaJs, FaJava, FaPython, FaReact } from 'react-icons/fa'
import { SiAngular, SiTypescript, SiMongodb, SiMysql, SiSpringboot } from 'react-icons/si'

const stack = [
  { icon: <FaHtml5 className="text-orange-500 text-3xl" />, name: 'HTML', years: '2-3 yrs', path: '/skills/html-css-js' },
  { icon: <FaCss3Alt className="text-blue-500 text-3xl" />, name: 'CSS', years: '2-3 yrs', path: '/skills/html-css-js' },
  { icon: <FaJs className="text-yellow-400 text-3xl" />, name: 'JavaScript', years: '2-3 yrs', path: '/skills/html-css-js' },
  { icon: <SiTypescript className="text-blue-600 text-3xl" />, name: 'TypeScript', years: '2-3 yrs', path: '/skills/typescript' },
  { icon: <FaReact className="text-cyan-400 text-3xl" />, name: 'React', years: '2-3 yrs', path: '/skills/react' },
  { icon: <SiAngular className="text-red-600 text-3xl" />, name: 'Angular', years: '1-2 yrs', path: '/skills/angular' },
  { icon: <FaJava className="text-red-500 text-3xl" />, name: 'Java', years: '2-3 yrs', path: '/skills/java' },
  { icon: <FaPython className="text-blue-400 text-3xl" />, name: 'Python', years: '4-5 yrs', path: '/skills/python' },
  { icon: <SiMongodb className="text-green-600 text-3xl" />, name: 'MongoDB', years: '1-2 yrs', path: '/skills/mongodb' },
  { icon: <SiMysql className="text-blue-700 text-3xl" />, name: 'MySQL', years: '2-3 yrs', path: '/skills/mysql' },
  { icon: <SiSpringboot className="text-green-500 text-3xl" />, name: 'Spring Boot', years: '<1 yr', path: '/skills/spring-boot' },
  { icon: <span className="text-yellow-600 text-2xl font-bold">PLC</span>, name: 'Ladder Logic', years: '1-2 yrs', path: '/skills/plc' },
]

function Skills() {
  const navigate = useNavigate()
  return (
    <section className="px-8 py-12 max-w-5xl mx-auto w-full">

      {/* Section heading with gradient divider */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 pb-4">Tech Stack</h2>
        <div className="h-px bg-gradient-to-r from-gray-400 via-gray-300 to-transparent" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
        {stack.map(({ icon, name, years, path }) => (
          <div
            key={name}
            onClick={() => navigate(path)}
            className="flex flex-col items-center gap-2 bg-white rounded-xl p-4 shadow-sm hover:shadow-md hover:ring-2 hover:ring-blue-400 cursor-pointer transition-all"
          >
            {icon}
            <span className="text-sm font-semibold text-gray-800">{name}</span>
            <span className="text-xs text-gray-400">{years}</span>
          </div>
        ))}
      </div>

    </section>
  )
}

export default Skills
