import { useNavigate } from 'react-router-dom'
import { FaArrowLeft, FaPython } from 'react-icons/fa'
import { SiMongodb, SiPostman, SiFlask, SiAngular } from 'react-icons/si'
import { WiDaySunny } from 'react-icons/wi'
import { TbMap2 } from 'react-icons/tb'
import restaurantBizLogo from '../assets/RestaurantBiz_Logo.png'

function RestaurantBizDetail() {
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
            src={restaurantBizLogo}
            alt="RestaurantBiz Logo"
            className="w-28 h-28 object-contain rounded-xl"
          />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">RestaurantBiz</h1>
            <p className="text-blue-600 font-medium mt-1">Full-Stack Web Application</p>
            <div className="flex gap-2 flex-wrap mt-3">
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">Full-Stack</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">Angular</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">Python Flask</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">MongoDB</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">Maps API</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">Weather API</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">Postman</span>
            </div>
          </div>
        </div>

        {/* Tech Stack Strip */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-5">Built With</h2>
          <div className="flex flex-wrap gap-6 items-center">
            <div className="flex flex-col items-center gap-2">
              <SiAngular className="text-red-600 text-4xl" />
              <span className="text-xs font-semibold text-gray-700">Angular</span>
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
              <TbMap2 className="text-blue-600 text-4xl" />
              <span className="text-xs font-semibold text-gray-700">Maps API</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <WiDaySunny className="text-yellow-500 text-4xl" />
              <span className="text-xs font-semibold text-gray-700">Weather API</span>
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
            RestaurantBiz is a full-stack web application centred around showcasing restaurants across
            Northern Ireland. The project is structured around a clear three-tiered data model — Restaurants,
            Dishes within each restaurant, and Reviews for individual dishes — creating a rich, hierarchical
            dataset that reflects how real-world restaurant platforms are organised. The frontend presents
            this data in an engaging, user-friendly interface, while the backend handles all data management,
            API logic, and third-party integrations. The project demonstrates confidence working across the
            full stack and integrating multiple external APIs into a cohesive application.
          </p>
        </div>

        {/* Three-Tiered Structure */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Three-Tiered Data Architecture</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            The data model was deliberately structured across three interconnected layers: Restaurants at
            the top level, Dishes nested within each restaurant, and Reviews attached to individual dishes.
            This hierarchy mirrors how a real dining platform would organise its content, and it gave me
            the opportunity to design and work with relational-style data within a NoSQL environment. Each
            layer required its own set of CRUD endpoints, and managing the relationships between them cleanly
            was one of the more interesting architectural challenges of the project. The structure also made
            the frontend more dynamic, as users can navigate from a restaurant down through its menu to read
            and explore dish-level reviews.
          </p>
        </div>

        {/* Frontend */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <div className="flex items-center gap-3 mb-4">
            <SiAngular className="text-red-600 text-2xl" />
            <h2 className="text-xl font-bold text-gray-900">Frontend — Angular</h2>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
            The frontend was built using Angular, which gave me experience working with a fully opinionated,
            component-based framework outside of React. Angular's structured approach to services, modules,
            and two-way data binding made it well-suited to an application with multiple interconnected
            data layers. The interface was designed to present the restaurants created on the backend in a
            clean, browsable format — surfacing each restaurant's description, location, dishes, and reviews
            in a way that felt natural and easy to navigate. Using Angular pushed me to think more formally
            about application architecture, and deepened my understanding of how large-scale frontend
            frameworks organise complex UIs.
          </p>
        </div>

        {/* Backend */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <div className="flex items-center gap-3 mb-4">
            <SiFlask className="text-gray-800 text-2xl" />
            <h2 className="text-xl font-bold text-gray-900">Backend — Python Flask</h2>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
            The backend was built with Python and Flask, exposing a RESTful API that the Angular frontend
            consumes. I implemented a full suite of endpoints covering all three data tiers — restaurants,
            dishes, and reviews — handling creation, retrieval, updating, and deletion across each layer.
            Flask's minimal footprint made it straightforward to structure the API cleanly, and I was able
            to keep the route logic organised and easy to reason about throughout the project. The backend
            also acts as the integration point for the Maps and Weather APIs, fetching and forwarding
            external data to the frontend as needed.
          </p>
        </div>

        {/* MongoDB */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <div className="flex items-center gap-3 mb-4">
            <SiMongodb className="text-green-600 text-2xl" />
            <h2 className="text-xl font-bold text-gray-900">Database — MongoDB</h2>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
            MongoDB was the natural choice for a project built around a hierarchical, document-style data
            model. Storing restaurants, dishes, and reviews as nested or referenced documents felt intuitive
            and aligned closely with the shape of the data itself. The flexibility of MongoDB's schema meant
            I could iterate on the data structure as the project evolved without the friction of database
            migrations, which was a significant advantage during development. PyMongo kept the integration
            with Flask clean and concise, and querying across the three tiers remained straightforward
            throughout. The combination of MongoDB's document model and Flask's lightweight API layer proved
            to be a productive and well-matched pairing for this kind of content-rich application.
          </p>
        </div>

        {/* Maps & Weather APIs */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <div className="flex items-center gap-3 mb-4">
            <TbMap2 className="text-blue-600 text-2xl" />
            <h2 className="text-xl font-bold text-gray-900">Maps & Weather API Integration</h2>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
            One of the standout features of RestaurantBiz is the integration of both a Maps API and a
            Weather API, adding a real layer of contextual value to the user experience. The Maps API
            is used to pinpoint each restaurant's location based on its town in Northern Ireland, presenting
            users with an interactive map view that makes it easy to understand where a restaurant is situated
            geographically. Alongside this, the Weather API surfaces live local weather conditions for each
            restaurant's area — a subtle but genuinely useful detail that adds personality to the platform.
            Integrating two third-party APIs alongside the core application logic required careful handling
            of asynchronous requests and error states, and gave me valuable hands-on experience working
            with external data sources in a production-style context.
          </p>
        </div>

        {/* Postman Testing */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <div className="flex items-center gap-3 mb-4">
            <SiPostman className="text-orange-500 text-2xl" />
            <h2 className="text-xl font-bold text-gray-900">API Testing — Postman</h2>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
            All Flask endpoints were tested thoroughly using Postman throughout the development process.
            With three data tiers each requiring their own CRUD operations, having a reliable way to
            validate endpoint behaviour before frontend integration was essential. Postman allowed me to
            send structured requests, inspect responses, and catch issues early — ensuring each endpoint
            behaved correctly and consistently before the Angular frontend was connected. This workflow
            kept the integration phase clean and significantly reduced the time spent debugging data issues
            on the frontend side.
          </p>
        </div>

        {/* Key Takeaways */}
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Key Takeaways</h2>
          <ul className="text-gray-600 text-sm leading-relaxed space-y-2 list-disc list-inside">
            <li>Designed and implemented a three-tiered data architecture across restaurants, dishes, and reviews</li>
            <li>Built a complete REST API in Python Flask covering full CRUD operations across all data layers</li>
            <li>Developed a frontend in Angular, broadening experience beyond React to a fully opinionated framework</li>
            <li>Used MongoDB's document model to store and query hierarchical, content-rich data intuitively</li>
            <li>Integrated a Maps API to display restaurant locations across Northern Ireland interactively</li>
            <li>Integrated a live Weather API to surface real-time local conditions per restaurant location</li>
            <li>Applied Postman for systematic endpoint validation across all three data tiers</li>
          </ul>
        </div>

      </div>
    </div>
  )
}

export default RestaurantBizDetail
