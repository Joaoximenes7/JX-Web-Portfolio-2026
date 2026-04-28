import { useNavigate } from 'react-router-dom'
import { FaArrowLeft, FaReact, FaDatabase } from 'react-icons/fa'
import { SiSpringboot, SiMysql } from 'react-icons/si'
import squadLogo from '../assets/JX_SquadCreator_Logo.png'

function JXSquadCreatorDetail() {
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
            src={squadLogo}
            alt="JX Squad Creator Logo"
            className="w-28 h-28 object-contain rounded-xl"
          />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">JX Squad Creator</h1>
            <p className="text-blue-600 font-medium mt-1">Full-Stack Web Application</p>
            <div className="flex gap-2 flex-wrap mt-3">
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">Full-Stack</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">React</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">Spring Boot</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">MySQL</span>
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
              <SiSpringboot className="text-green-600 text-4xl" />
              <span className="text-xs font-semibold text-gray-700">Spring Boot</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <SiMysql className="text-blue-700 text-4xl" />
              <span className="text-xs font-semibold text-gray-700">MySQL</span>
            </div>
          </div>
        </div>

        {/* Overview */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Project Overview</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            JX Squad Creator is a full-stack football squad builder that puts creative control in the hands
            of the user. After logging in, users can build and customise their own football squads —
            choosing their format, designing their kit, naming their team, and setting up their tactical
            identity from a range of real-world playing styles. Completed squads can be saved to the user's
            account and also exported as an image, making the experience genuinely shareable and personal.
            The project pushed me to work across authentication, relational data modelling, interactive UI,
            and image generation — all within a single cohesive application.
          </p>
        </div>

        {/* Squad Formats */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Squad Formats</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Users can choose to create a squad in one of three formats — 5-a-side, 7-a-side, or
            11-a-side — each rendering the appropriate pitch layout with the correct number of player slots.
            The formation and player positions adjust dynamically based on the selected format and tactical
            setup, giving the builder a realistic and responsive feel. This required careful state management
            across the formation logic and player slot components, and was one of the more technically
            rewarding parts of the build to get right.
          </p>
        </div>

        {/* Kit Customisation */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Kit & Jersey Customisation</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            One of the most visually engaging features of the app is the jersey customisation system.
            Users can select from a range of kit patterns and choose their preferred colours, resulting
            in a unique jersey design that is applied to all players in their squad. The customisation
            panel was built to be intuitive and immediate — changes reflect in real time on the squad view,
            giving users a satisfying and interactive design experience. Building this feature developed my
            skills in dynamic styling, component-level state, and rendering visual output based on user input.
          </p>
        </div>

        {/* Tactics */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Tactical Setup</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Users can define the tactical identity of their squad by selecting from a set of attacking and
            defensive styles inspired by real football philosophy. Attacking options include styles such as
            Possession, Counter, and Direct, while defensive setups range from Gegenpressing and High Line
            to Low Block and Balanced. These choices are stored alongside the squad and displayed as part
            of the team's profile, giving each saved squad a genuine tactical identity beyond just the
            player names. Implementing this system required modelling tactical data cleanly in the backend
            and surfacing it clearly in the UI — a good exercise in thinking about both data structure and
            user experience simultaneously.
          </p>
        </div>

        {/* Subs Bench */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Substitutes Bench</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            In addition to the starting lineup, users can populate a substitutes bench — adding depth to
            their squad and making the builder feel complete and realistic. Bench players are displayed
            separately from the main formation but are saved as part of the squad record, included in
            the exported image, and contribute to the overall squad identity. Managing two distinct groups
            of players within the same squad state reinforced good component design and state management
            practices throughout the build.
          </p>
        </div>

        {/* Save & Export */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Save Squad & Export as Image</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Once a squad is complete, users have two options — save their squad to their account for future
            viewing and editing, or export a snapshot of their squad as a downloadable image. The image
            export captures the full squad view including the formation, jersey design, player names, team
            name, and tactical information, making it easy to share. Implementing the image export was a
            particularly interesting challenge, requiring DOM-to-image conversion within React and ensuring
            the output was clean and well-formatted regardless of the squad configuration. The save feature
            is backed by the Spring Boot API and MySQL database, persisting all squad data reliably against
            the authenticated user's account.
          </p>
        </div>

        {/* Backend */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <div className="flex items-center gap-3 mb-4">
            <SiSpringboot className="text-green-600 text-2xl" />
            <h2 className="text-xl font-bold text-gray-900">Backend — Spring Boot & MySQL</h2>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
            The backend was built using Java and Spring Boot, which gave me valuable experience working
            with an enterprise-grade framework. Spring Boot handled user authentication, squad persistence,
            and all API endpoints cleanly, with MySQL providing a structured relational database well-suited
            to the clearly defined relationships between users, squads, players, and tactical settings.
            Using a relational database here was a deliberate contrast to my MongoDB experience — the
            structured schema of MySQL was a natural fit for data with well-defined relationships and
            enforced integrity. Spring Boot's conventions made the backend straightforward to organise
            and scale, and the combination of Java's type safety and Spring's dependency injection gave
            the codebase a robust and maintainable structure.
          </p>
        </div>

        {/* Key Takeaways */}
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Key Takeaways</h2>
          <ul className="text-gray-600 text-sm leading-relaxed space-y-2 list-disc list-inside">
            <li>Built a full-stack application with user authentication, persistent data, and interactive UI</li>
            <li>Implemented dynamic squad formation rendering for 5-a-side, 7-a-side, and 11-a-side formats</li>
            <li>Developed a real-time jersey customisation system with pattern and colour selection</li>
            <li>Designed a tactical setup system covering attacking and defensive playing styles</li>
            <li>Managed a substitutes bench as part of the broader squad data model</li>
            <li>Implemented DOM-to-image export so users can download and share their squad</li>
            <li>Gained enterprise-level backend experience using Spring Boot and a relational MySQL database</li>
          </ul>
        </div>

      </div>
    </div>
  )
}

export default JXSquadCreatorDetail
