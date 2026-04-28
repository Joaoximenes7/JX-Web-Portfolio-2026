import { useNavigate } from 'react-router-dom'
import { FaArrowLeft, FaReact } from 'react-icons/fa'
import { SiVite } from 'react-icons/si'
import brogramLogo from '../assets/BROGRAM_logo.png'

function BrogramDetail() {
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
            src={brogramLogo}
            alt="Brogram Logo"
            className="w-28 h-28 object-contain rounded-xl"
          />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Brogram</h1>
            <p className="text-blue-600 font-medium mt-1">30-Day Gym Tracker — Frontend Project</p>
            <div className="flex gap-2 flex-wrap mt-3">
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">React</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">Vite</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-medium px-3 py-1 rounded-full">Local Storage</span>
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
              <SiVite className="text-purple-500 text-4xl" />
              <span className="text-xs font-semibold text-gray-700">Vite</span>
            </div>
          </div>
        </div>

        {/* Overview */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Project Overview</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Brogram is a 30-day gym tracker built as a frontend React project, designed to take someone
            from beginner to consistent gym-goer through a structured, progressive training programme.
            The app presents a full 30-day Bro Split plan — Push, Pull, Legs, repeat — with each workout
            card unlocking only once the previous session has been completed. It's a clean, focused tool
            that turns a training plan into an interactive experience rather than a static document,
            keeping the user accountable and motivated throughout the 30 days.
          </p>
        </div>

        {/* The Bro Split */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">The Bro Split Structure</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            The programme follows the classic <strong>Bro Split</strong> — a time-tested training structure
            that dedicates each session to a specific muscle group. The rotation is Push → Pull → Legs,
            repeated throughout the 30 days. Push days target chest, shoulders, and triceps; Pull days
            focus on back and biceps; Legs days cover quads, hamstrings, glutes, and calves. Each session
            includes a dedicated warmup followed by the main workout, and every exercise follows a
            strict <strong>2-2-2 tempo</strong> — two seconds down, two seconds pause, two seconds up —
            with weights chosen to challenge the lifter through every set with good form.
          </p>
        </div>

        {/* Progressive Locking */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Progressive Unlock System</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            One of the core mechanics of Brogram is its progressive locking system. Users cannot jump
            ahead — each workout card remains locked until the previous session has been marked as
            complete. This enforces the structure of the programme and keeps the user on track day by day.
            Implementing this required tracking completion state across all 30 workouts and conditionally
            rendering each card based on whether the one before it has been finished. It's a simple but
            effective mechanic that makes the app feel genuinely purposeful rather than just a static list.
          </p>
        </div>

        {/* Local Storage Persistence */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Progress Persistence with Local Storage</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Progress is saved directly to the browser's local storage, meaning the user's completed
            workouts survive page refreshes and browser closes without any backend or database required.
            Each time a workout is logged or completed, the app serialises the current state and writes it
            to local storage, then reads it back on load to restore the user's progress. This was a great
            exercise in thinking about state persistence in a frontend-only context, and demonstrates
            a practical understanding of how to deliver a stateful experience without a server.
          </p>
        </div>

        {/* Workout Detail & Logging */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Workout Cards & Logging</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Each of the 30 days is represented by a workout card displayed in a grid, showing the day
            number, workout type (Push, Pull, or Legs), and its current status. Clicking an unlocked card
            opens a modal with the full session — warmup exercises and main lifts, each with their
            prescribed sets and reps. Users can log their session and mark it as complete, which updates
            the card's visual state and unlocks the next day. The modal-based detail view keeps the main
            interface clean while still making all the information immediately accessible.
          </p>
        </div>

        {/* Key Takeaways */}
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Key Takeaways</h2>
          <ul className="text-gray-600 text-sm leading-relaxed space-y-2 list-disc list-inside">
            <li>Built a fully interactive 30-day training tracker using React and Vite</li>
            <li>Implemented a progressive unlock system that enforces programme structure</li>
            <li>Used local storage to persist workout progress across sessions without a backend</li>
            <li>Designed a modal-driven workout detail view keeping the UI clean and focused</li>
            <li>Structured a comprehensive workout dataset covering Push, Pull, and Legs across 30 days</li>
            <li>Developed a practical understanding of state management and UI-driven data flow in React</li>
          </ul>
        </div>

      </div>
    </div>
  )
}

export default BrogramDetail
