const useCases = [
  {
    industry: "Dental, med spa, and private clinics",
    focus: "Appointment capture and front-desk overflow",
    description:
      "Answer new-patient inquiries, handle appointment requests, route urgent calls, and reduce voicemail dependency during peak hours.",
  },
  {
    industry: "Home services and field teams",
    focus: "After-hours lead capture",
    description:
      "Book jobs, triage emergencies, qualify service requests, and keep opportunities moving when the office is closed or the team is on-site.",
  },
  {
    industry: "Law firms and legal intake",
    focus: "Client screening and consultation booking",
    description:
      "Gather matter type, urgency, and caller details before routing qualified consultations to the right person on your team.",
  },
  {
    industry: "Real estate and property teams",
    focus: "Lead response and viewing coordination",
    description:
      "Qualify buyers or renters, coordinate showing requests, and create faster follow-up loops for inbound listing and leasing calls.",
  },
  {
    industry: "Multi-location operators",
    focus: "Consistent call coverage across sites",
    description:
      "Standardize greetings, booking logic, and escalations while still routing each location’s calls with the right local context.",
  },
  {
    industry: "Agencies and white-label partners",
    focus: "Sell AI voice as a retained offer",
    description:
      "Package VoiceNex AI delivery into your own services and use scalable white-label infrastructure to expand without building from scratch.",
  },
];

export default function UseCases() {
  return (
    <section id="use-cases" className="py-24 relative">
      <div className="section-divider" />
      <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-purple-700/10 blur-3xl" />
      <div className="absolute right-0 top-1/3 h-72 w-72 rounded-full bg-fuchsia-700/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="text-purple-400 text-sm font-semibold uppercase tracking-wider">
            Use Cases
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-5">
            Best-fit offers for <span className="gradient-text">high-intent inbound calls</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            The strongest wins usually come from businesses where speed to answer,
            smart routing, and consistent booking matter more than adding another rep.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {useCases.map((useCase, index) => (
            <div
              key={useCase.industry}
              className="rounded-3xl glass p-6 hover:bg-white/[0.07]"
            >
              <div className="mb-4 inline-flex rounded-full border border-purple-400/25 bg-purple-500/10 px-3 py-1 text-xs font-bold tracking-[0.2em] text-purple-200">
                0{index + 1}
              </div>
              <h3 className="text-xl font-semibold text-white">{useCase.industry}</h3>
              <p className="mt-2 text-sm font-medium text-purple-200">{useCase.focus}</p>
              <p className="mt-4 text-sm leading-7 text-gray-400">{useCase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
