import profilePic from '../assets/profile.jpg'

function Hero() {
  return (
    <section className="min-h-screen flex flex-col px-8">

      {/* Main content */}
      <div className="flex flex-1 items-center justify-center gap-16 max-w-5xl mx-auto w-full">

        {/* Profile Picture */}
        <div className="shrink-0">
          <img
            src={profilePic}
            alt="Joao Ximenes"
            className="w-72 h-72 rounded-full object-cover shadow-xl ring-4 ring-blue-600"
          />
        </div>

        {/* Intro Text */}
        <div className="flex flex-col gap-4">
          <h1 className="text-5xl font-bold text-gray-900">
            Hi, I'm Joao Ximenes
          </h1>
          <p className="text-xl text-gray-600 max-w-xl"> 
            I'm a final year Computing student at Ulster University with hands-on industry experience from a placement year in software engineering.
            I'm passionate about building things — whether that's software, systems, or experiences — and I'm open to a wide range of roles where I can bring curiosity, drive, and a willingness to learn. I'm eager to join a team where I can contribute, grow, and make a genuine impact.
          </p>
          <a
            href="#contact"
            className="mt-2 w-fit bg-blue-600 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Get in touch
          </a>
        </div>

      </div>

    </section>
  )
}

export default Hero
