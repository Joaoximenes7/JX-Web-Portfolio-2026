import { useNavigate } from 'react-router-dom'
import { FaArrowLeft, FaEnvelope, FaPhone } from 'react-icons/fa'

function Contact() {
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
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Contact</h1>
        <p className="text-gray-500 text-sm mb-10">
          Feel free to reach out — whether it's an opportunity, a project, or just a conversation.
        </p>

        {/* Contact cards */}
        <div className="flex flex-col gap-4">

          <a
            href="mailto:jpcx04@outlook.com"
            className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-md hover:ring-2 hover:ring-blue-400 transition-all flex items-center gap-5"
          >
            <div className="bg-blue-50 rounded-full p-4">
              <FaEnvelope className="text-blue-500 text-2xl" />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium mb-0.5">Email</p>
              <p className="text-gray-900 font-semibold group-hover:text-blue-600 transition-colors">
                jpcx04@outlook.com
              </p>
            </div>
          </a>

          <a
            href="tel:07554968392"
            className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-md hover:ring-2 hover:ring-blue-400 transition-all flex items-center gap-5"
          >
            <div className="bg-blue-50 rounded-full p-4">
              <FaPhone className="text-blue-500 text-2xl" />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium mb-0.5">Phone</p>
              <p className="text-gray-900 font-semibold group-hover:text-blue-600 transition-colors">
                07554 968392
              </p>
            </div>
          </a>

        </div>

      </div>
    </div>
  )
}

export default Contact
