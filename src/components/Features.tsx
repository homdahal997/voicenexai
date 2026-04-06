const features = [
  {
    label: "01",
    title: "Inbound and outbound call handling",
    description:
      "Answer missed calls, run appointment reminders, follow up on leads, and trigger outbound campaigns without adding headcount.",
  },
  {
    label: "02",
    title: "Real calendar booking",
    description:
      "Book, reschedule, and confirm appointments inside the conversation so callers never have to wait for a callback.",
  },
  {
    label: "03",
    title: "Lead qualification that feels human",
    description:
      "Capture budget, urgency, service type, and intent before routing qualified opportunities to your team.",
  },
  {
    label: "04",
    title: "24/7 customer support coverage",
    description:
      "Handle FAQs, after-hours requests, and overflow traffic with instant responses instead of voicemail.",
  },
  {
    label: "05",
    title: "Analytics and workflow visibility",
    description:
      "Track call outcomes, refine scripts, and see where bookings, transfers, and drop-offs happen across the funnel.",
  },
  {
    label: "06",
    title: "Multilingual and white-label ready",
    description:
      "Deliver branded voice experiences with partner-grade infrastructure, multilingual support, and room to grow into white-label offers.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="section-divider" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="text-purple-400 text-sm font-semibold uppercase tracking-wider">
            Features
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-5">
            Everything you need to <span className="gradient-text">automate the phone</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            VoiceNex AI combines partner-grade AI voice tooling with hands-on
            deployment so you can focus on conversion, retention, and customer
            experience instead of missed calls.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-3xl glass p-6 hover:bg-white/[0.07] hover:glow-sm"
            >
              <div className="mb-5 inline-flex rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 text-xs font-bold tracking-[0.2em] text-purple-200">
                {feature.label}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-sm leading-7">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
