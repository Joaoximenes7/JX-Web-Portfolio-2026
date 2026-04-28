import { useNavigate } from 'react-router-dom'
import { FaArrowLeft, FaMapMarkerAlt, FaGraduationCap, FaDumbbell, FaFutbol, FaMountain, FaStar } from 'react-icons/fa'

function AboutMe() {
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
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Joao Ximenes</h1>
        <div className="flex items-center gap-2 text-gray-500 text-sm mb-10">
          <FaMapMarkerAlt className="text-blue-500" />
          <span>Craigavon, Northern Ireland</span>
        </div>

        {/* Education */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-1">Education</h2>
          <div className="h-px bg-gradient-to-r from-gray-400 via-gray-300 to-transparent mb-6" />

          <div className="flex flex-col gap-4">

            <div className="bg-white rounded-xl p-6 shadow-sm flex gap-4 items-start">
              <FaGraduationCap className="text-blue-500 text-2xl mt-1 shrink-0" />
              <div>
                <h3 className="font-bold text-gray-900">BSc Computing Technologies</h3>
                <p className="text-blue-600 text-sm font-medium mt-0.5">Ulster University, Belfast</p>
                <p className="text-gray-400 text-xs mt-0.5">2022 – 2026 · Expected 2:1</p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm flex gap-4 items-start">
              <FaGraduationCap className="text-gray-500 text-2xl mt-1 shrink-0" />
              <div>
                <h3 className="font-bold text-gray-900">Secondary School</h3>
                <p className="text-blue-600 text-sm font-medium mt-0.5">St Patrick's Grammar School, Armagh</p>
                <p className="text-gray-400 text-xs mt-0.5">2015 – 2022</p>
              </div>
            </div>

          </div>
        </div>

        {/* Hobbies */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-1">Hobbies</h2>
          <div className="h-px bg-gradient-to-r from-gray-400 via-gray-300 to-transparent mb-6" />

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-5 shadow-sm flex flex-col items-center gap-3">
              <FaDumbbell className="text-blue-500 text-3xl" />
              <span className="text-sm font-semibold text-gray-800">Gym</span>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm flex flex-col items-center gap-3">
              <FaFutbol className="text-green-600 text-3xl" />
              <span className="text-sm font-semibold text-gray-800">Football</span>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm flex flex-col items-center gap-3">
              <FaMountain className="text-gray-600 text-3xl" />
              <span className="text-sm font-semibold text-gray-800">Hiking</span>
            </div>
          </div>
        </div>

        {/* Personal Skills */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-1">Personal Skills</h2>
          <div className="h-px bg-gradient-to-r from-gray-400 via-gray-300 to-transparent mb-6" />

          <div className="flex flex-wrap gap-3">
            {['Leadership', 'Team Player', 'Hard Worker', 'Enthusiastic', 'Problem Solver', 'Quick Learner', 'Adaptable', 'Communicator', 'Self-Motivated', 'Detail-Oriented'].map((skill) => (
              <div
                key={skill}
                className="flex items-center gap-2 bg-white rounded-full px-5 py-2.5 shadow-sm text-sm font-semibold text-gray-800"
              >
                <FaStar className="text-blue-500 text-xs" />
                {skill}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default AboutMe
