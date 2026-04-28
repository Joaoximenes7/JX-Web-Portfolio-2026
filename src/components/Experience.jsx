function Experience() {
  return (
    <section className="px-8 py-12 max-w-5xl mx-auto w-full">

      {/* Section heading with gradient divider */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 pb-4">Experience</h2>
        <div className="h-px bg-gradient-to-r from-gray-400 via-gray-300 to-transparent" />
      </div>

      {/* Experience cards */}
      <div className="flex flex-col gap-6">

        {/* Placement */}
        <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between flex-wrap gap-2">
            <div>
              <h3 className="text-lg font-bold text-gray-900">PLC Systems/ Software Engineer</h3>
              <p className="text-blue-600 font-medium text-sm mt-1">Placement Year</p>
            </div>
            <span className="text-sm text-gray-400 whitespace-nowrap">2024 – 2025</span>
          </div>
          <p className="mt-3 text-gray-600 text-sm leading-relaxed">
            During my placement year I configured and commissioned PLC systems from factory state,
            covering firmware updates, network configuration, and protocol setup, while integrating
            controllers into industrial networks with live IP deployment. I supported the testing,
            validation, and troubleshooting of automation systems throughout commissioning phases,
            assisting engineers in diagnosing and resolving faults across both hardware and software
            layers. I developed modular PLC logic using Ladder Logic and function blocks, and
            contributed to technical documentation including sections of the Functional Design
            Specification (FDS) used for system implementation and client approval.
          </p>
        </div>

        {/* McDonald's */}
        <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between flex-wrap gap-2">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Crew Trainer <span className="text-gray-400 font-normal">— previously Crew Team Member</span></h3>
              <p className="text-blue-600 font-medium text-sm mt-1">McDonald's</p>
            </div>
            <span className="text-sm text-gray-400 whitespace-nowrap">2021 – Present</span>
          </div>
          <p className="mt-3 text-gray-600 text-sm leading-relaxed">
            What began as an entry-level crew role quickly became a platform for personal and professional growth.
            I consistently demonstrated reliability, initiative, and a strong work ethic, which led to my progression
            into a Crew Trainer position. In this role I took ownership of onboarding and developing new team members,
            delivering structured training, offering constructive feedback, and adapting my communication style to suit
            each individual. I became a go-to point of contact during busy service periods, naturally stepping into a
            leadership capacity — keeping the team focused, motivated, and working efficiently under pressure.
            This experience sharpened my interpersonal and communication skills significantly, and taught me the value
            of patience, accountability, and leading by example. The ability to bring out the best in those around me
            is something I now carry into every team environment I work in.
          </p>
        </div>

      </div>

    </section>
  )
}

export default Experience
