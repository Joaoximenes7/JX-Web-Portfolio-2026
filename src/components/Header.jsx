import { FaGithub, FaLinkedin } from 'react-icons/fa'

function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-blue-600 text-white shadow-md z-50">
      <div className="w-full px-8 py-8 flex items-center justify-between">

        {/* Logo / Name */}
        <a href="#" className="text-xl font-bold tracking-wide hover:text-blue-200 transition-colors">
          Joao Ximenes
        </a>


        {/* Social Icons */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Joaoximenes7"
            target="_blank"
            rel="noreferrer"
            className="text-2xl hover:text-blue-200 transition-colors"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/joao-ximenes-51547b223"
            target="_blank"
            rel="noreferrer"
            className="text-2xl hover:text-blue-200 transition-colors"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
        </div>

      </div>
    </header>
  )
}

export default Header
