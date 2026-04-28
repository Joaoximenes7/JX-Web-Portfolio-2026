import { useNavigate } from 'react-router-dom'
import { FaArrowLeft, FaReact, FaPython } from 'react-icons/fa'
import { SiMongodb, SiPostman, SiFlask } from 'react-icons/si'
import airVistaLogo from '../assets/AirVistaLogo.png'

function AirVistaDetail() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <div className="max-w-4xl mx-auto px-8 py-12">

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm mb-10 transition-colors"
        >
          <FaArrowLeft />
          Back to Portfolio
        </button>

        {/* Hero */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6 flex items-center gap-6 flex-wrap">
          <img
            src={airVistaLogo}
            alt="AirVista Airlines Logo"
            className="w-28 h-28 object-contain rounded-xl"
          />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">AirVista Airlines</h1>
            <p className="text-blue-600 font-medium mt-1">Final Year University Project</p>
            <div className="flex gap-2 flex-wrap mt-3">
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">Full-Stack</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">React</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">Python Flask</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">MongoDB</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">Postman</span>
            </div>
          </div>
        </div>

        {/* Tech Stack Strip */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-5">Built With</h2>
          <div className="flex flex-wrap gap-6 items-center">
            <div className="flex flex-col items-center gap-2">
              <FaReact className="text-cyan-400 text-4xl" />
              <span className="text-xs font-semibold text-gray-700">React</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <FaPython className="text-blue-500 text-4xl" />
              <span className="text-xs font-semibold text-gray-700">Python</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <SiFlask className="text-gray-800 text-4xl" />
              <span className="text-xs font-semibold text-gray-700">Flask</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <SiMongodb className="text-green-600 text-4xl" />
              <span className="text-xs font-semibold text-gray-700">MongoDB</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <SiPostman className="text-orange-500 text-4xl" />
              <span className="text-xs font-semibold text-gray-700">Postman</span>
            </div>
          </div>
        </div>

        {/* Overview */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Project Overview</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            AirVista Airlines was developed as my final year university project and represents the most
            technically comprehensive application I have built to date. The goal was to design and deliver
            a fully functional airline booking platform that replicates a real-world user journey — from
            flight discovery and seat selection through to booking confirmation and the dynamic generation
            of a personalised boarding pass. The project required careful planning across both the front and
            back end, and pushed me to think about the application holistically as a complete, production-quality system.
          </p>
        </div>

        {/* Frontend */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Frontend — React</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            The frontend was built entirely in React, with a component-driven architecture that kept the
            UI modular, maintainable, and scalable. I implemented a multi-step booking flow that guides
            the user through flight search, passenger details, seat selection, and payment — managing
            complex application state across each stage to ensure a smooth and intuitive experience.
            The interface was designed with usability and visual clarity in mind, producing a polished result
            that closely mirrors what you would expect from a commercial airline website. The final step of
            the flow dynamically renders a fully personalised boarding pass based on the user's booking data,
            bringing the whole journey together in a satisfying and functional way.
          </p>
        </div>

        {/* Backend */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Backend — Python Flask</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            The backend was built using Python and the Flask framework, providing a clean and efficient
            REST API that the React frontend communicates with throughout the booking process. I designed
            and implemented a series of endpoints responsible for handling flight data retrieval, booking
            creation, passenger record management, and boarding pass generation. Flask's lightweight nature
            made it ideal for building a focused, purpose-built API, and I structured the codebase with
            separation of concerns in mind to keep the backend logic organised and easy to extend. The
            backend also handles the generation of boarding pass data, formatting and returning all
            relevant booking details for the frontend to render.
          </p>
        </div>

        {/* Postman Testing */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">API Testing — Postman</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Throughout development I used Postman extensively to test and validate all API endpoints before
            integrating them into the frontend. This allowed me to verify that each endpoint was returning
            the correct data structures, handling edge cases appropriately, and responding with the right
            HTTP status codes. Testing through Postman gave me confidence in the reliability of the backend
            before connecting it to the UI, and helped me catch and resolve issues early in the development
            cycle — resulting in a much smoother integration phase. This experience gave me a solid practical
            grounding in API testing methodologies that I can apply directly in a professional environment.
          </p>
        </div>

        {/* MongoDB */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <div className="flex items-center gap-3 mb-4">
            <SiMongodb className="text-green-600 text-2xl" />
            <h2 className="text-xl font-bold text-gray-900">Database — MongoDB</h2>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
            For the database layer I chose MongoDB, and it proved to be an excellent fit for the nature of
            this project. One of the things that immediately stood out was how intuitive it felt to work with —
            storing data as flexible JSON-like documents meant I could model bookings, passengers, and flight
            records in a way that closely matched the actual shape of the data flowing through the application,
            without being forced into rigid table structures. This made development faster and more natural,
            particularly when the structure of certain records evolved over time during the build. MongoDB's
            schema flexibility was a real advantage in a project like AirVista where the data relationships
            are varied — a booking document, for example, can nest passenger details and seat information
            together in a single, readable record. The seamless integration with Python via PyMongo kept the
            backend code clean and straightforward, and querying felt direct and expressive. Overall, MongoDB
            reduced friction throughout the data layer and let me focus on building features rather than
            wrestling with database configuration.
          </p>
        </div>

        {/* Key Takeaways */}
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Key Takeaways</h2>
          <ul className="text-gray-600 text-sm leading-relaxed space-y-2 list-disc list-inside">
            <li>Designed and delivered a complete full-stack application from scratch to deployment-ready state</li>
            <li>Built a REST API in Python Flask with structured, testable endpoints</li>
            <li>Managed complex multi-step state in React across an end-to-end booking flow</li>
            <li>Leveraged MongoDB's document model for flexible, intuitive data storage across bookings and passengers</li>
            <li>Applied Postman for systematic API validation throughout the development cycle</li>
            <li>Implemented dynamic boarding pass generation tied to live booking data</li>
            <li>Developed strong full-stack problem-solving skills by owning the frontend, backend, and database entirely</li>
          </ul>
        </div>

      </div>
    </div>
  )
}

export default AirVistaDetail
