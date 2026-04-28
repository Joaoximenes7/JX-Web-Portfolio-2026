import { useNavigate } from 'react-router-dom'
import airVistaLogo from '../assets/AirVistaLogo.png'
import restaurantBizLogo from '../assets/RestaurantBiz_Logo.png'
import squadLogo from '../assets/JX_SquadCreator_Logo.png'
import brogramLogo from '../assets/BROGRAM_logo.png'

function Projects() {
  const navigate = useNavigate()

  return (
    <section className="px-8 py-12 max-w-5xl mx-auto w-full">

      {/* Section heading with gradient divider */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 pb-4">Projects</h2>
        <div className="h-px bg-gradient-to-r from-gray-400 via-gray-300 to-transparent" />
      </div>

      {/* Project cards */}
      <div className="flex flex-col gap-6">

        {/* AirVista Airlines */}
        <div
          onClick={() => navigate('/projects/airvista')}
          className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all cursor-pointer hover:ring-2 hover:ring-blue-400 group"
        >
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <img
                src={airVistaLogo}
                alt="AirVista Airlines Logo"
                className="w-24 h-24 object-contain rounded-lg"
              />
              <div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">AirVista Airlines</h3>
                <p className="text-blue-600 font-medium text-sm mt-1">Full-Stack Web Application</p>
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">Full-Stack</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">React</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">Python Flask</span>
            </div>
          </div>
          <p className="mt-4 text-gray-600 text-sm leading-relaxed">
            AirVista Airlines is a fully integrated full-stack web application built to simulate a real-world
            airline booking experience from end to end. The platform covers the complete user journey — from
            browsing and selecting flights, through to passenger detail entry, seat selection, and payment —
            culminating in a dynamically generated boarding pass personalised to each booking. The project
            demonstrates a strong understanding of full-stack architecture, seamless front-to-back data flow,
            and attention to the kind of polished user experience that users actually expect from production-grade
            applications. Building AirVista pushed my ability to think holistically about systems, handle complex
            state across multiple views, and deliver a cohesive product from concept through to a working,
            deployable application.
          </p>
          <p className="mt-3 text-blue-500 text-xs font-medium group-hover:underline">Click to view full project details →</p>
        </div>

        {/* RestaurantBiz */}
        <div
          onClick={() => navigate('/projects/restaurantbiz')}
          className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all cursor-pointer hover:ring-2 hover:ring-blue-400 group"
        >
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <img
                src={restaurantBizLogo}
                alt="RestaurantBiz Logo"
                className="w-24 h-24 object-contain rounded-lg"
              />
              <div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">RestaurantBiz</h3>
                <p className="text-blue-600 font-medium text-sm mt-1">Full-Stack Web Application</p>
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">Full-Stack</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">Angular</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">Python Flask</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">MongoDB</span>
            </div>
          </div>
          <p className="mt-4 text-gray-600 text-sm leading-relaxed">
            RestaurantBiz is a full-stack platform showcasing restaurants across Northern Ireland, built around
            a three-tiered data structure of Restaurants, Dishes, and Reviews. The Angular frontend presents
            each restaurant with its description, menu, and dish reviews, while also integrating a Maps API
            to plot restaurant locations and a live Weather API to surface local conditions — all powered by
            a Python Flask backend and MongoDB database.
          </p>
          <p className="mt-3 text-blue-500 text-xs font-medium group-hover:underline">Click to view full project details →</p>
        </div>

        {/* JX Squad Creator */}
        <div
          onClick={() => navigate('/projects/squadcreator')}
          className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all cursor-pointer hover:ring-2 hover:ring-blue-400 group"
        >
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <img
                src={squadLogo}
                alt="JX Squad Creator Logo"
                className="w-24 h-24 object-contain rounded-lg"
              />
              <div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">JX Squad Creator</h3>
                <p className="text-blue-600 font-medium text-sm mt-1">Full-Stack Web Application</p>
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">Full-Stack</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">React</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">Spring Boot</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">MySQL</span>
            </div>
          </div>
          <p className="mt-4 text-gray-600 text-sm leading-relaxed">
            JX Squad Creator is a full-stack football squad builder where users log in and create their own
            squads in 5-a-side, 7-a-side, or 11-a-side formats. Users can customise jersey colours and patterns,
            name their team, set attacking and defensive tactical styles, and populate a subs bench — then save
            their squad to their account or export it as a downloadable image.
          </p>
          <p className="mt-3 text-blue-500 text-xs font-medium group-hover:underline">Click to view full project details →</p>
        </div>

        {/* Brogram */}
        <div
          onClick={() => navigate('/projects/brogram')}
          className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all cursor-pointer hover:ring-2 hover:ring-blue-400 group"
        >
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <img
                src={brogramLogo}
                alt="Brogram Logo"
                className="w-24 h-24 object-contain rounded-lg"
              />
              <div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">Brogram</h3>
                <p className="text-blue-600 font-medium text-sm mt-1">30-Day Gym Tracker</p>
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">React</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">Vite</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">Frontend</span>
            </div>
          </div>
          <p className="mt-4 text-gray-600 text-sm leading-relaxed">
            Brogram is a 30-day interactive gym tracker built in React, following a Push → Pull → Legs Bro Split.
            Workout cards unlock progressively as sessions are completed, with all progress saved to local storage
            so nothing is lost between visits. Each session includes a warmup, main lifts with sets and reps,
            and a 2-2-2 tempo structure — no backend required.
          </p>
          <p className="mt-3 text-blue-500 text-xs font-medium group-hover:underline">Click to view full project details →</p>
        </div>

      </div>

    </section>
  )
}

export default Projects
