const testimonials = [
  {
    title: "Replace voicemail with action",
    quote:
      "The fastest lift usually comes from turning missed calls into booked callbacks, confirmed appointments, or properly routed requests.",
    label: "Conversion-first",
  },
  {
    title: "Give staff cleaner handoffs",
    quote:
      "Instead of forcing your team to start every conversation from scratch, calls can arrive with intent, urgency, and next-step context already captured.",
    label: "Operational clarity",
  },
  {
    title: "Launch without building the platform yourself",
    quote:
      "Using a PulsyAI-backed partner stack means you can focus on the offer, scripts, and client outcomes instead of reinventing the infrastructure layer.",
    label: "Partner leverage",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 relative">
      <div className="section-divider" />
      <div className="absolute left-0 top-1/3 h-96 w-96 rounded-full bg-purple-600/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-purple-400 text-sm font-semibold uppercase tracking-wider">
            Why VoiceNex AI
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-5">
            Built for <span className="gradient-text">operators who care about results</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Instead of padded testimonials and generic SaaS promises, here is what
            the offer is designed to improve in real operations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div key={testimonial.title} className="rounded-3xl glass p-6">
              <div className="mb-4 inline-flex rounded-full border border-purple-400/25 bg-purple-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-purple-200">
                0{index + 1} • {testimonial.label}
              </div>
              <h3 className="text-xl font-semibold text-white">{testimonial.title}</h3>
              <p className="mt-4 text-sm leading-7 text-gray-300">{testimonial.quote}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl glass p-6 sm:p-8">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              "Deploy faster with clearer scope",
              "Capture more value from inbound intent",
              "Use partner infrastructure without looking generic",
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm text-gray-200">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
