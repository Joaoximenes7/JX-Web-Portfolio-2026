import { NavLink } from 'react-router-dom'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

function Navbar() {
  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'
    }`

  return (
    <header className="w-full bg-gray-100 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-8 py-5 flex items-center justify-between">

        {/* Name / Logo */}
        <NavLink to="/" className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
          Joao Ximenes
        </NavLink>

        {/* Nav links */}
        <nav className="flex items-center gap-8">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/about" className={linkClass}>About Me</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
        </nav>

        {/* Social icons */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Joaoximenes7"
            target="_blank"
            rel="noreferrer"
            className="text-2xl text-gray-900 hover:text-blue-600 transition-colors"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/joao-ximenes-51547b223"
            target="_blank"
            rel="noreferrer"
            className="text-2xl text-gray-900 hover:text-blue-600 transition-colors"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
        </div>

      </div>
      {/* Gradient divider */}
      <div className="h-px bg-gradient-to-r from-gray-400 via-gray-300 to-transparent" />
    </header>
  )
}

export default Navbar
