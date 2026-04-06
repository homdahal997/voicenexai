const steps = [
  {
    step: "01",
    title: "Map the call journey",
    description:
      "We define your call goals, objections, routing rules, booking logic, and the outcomes that matter most to your team.",
  },
  {
    step: "02",
    title: "Connect the stack",
    description:
      "We connect numbers, calendars, CRM workflows, and any follow-up channels needed to make the voice agent actually operational.",
  },
  {
    step: "03",
    title: "Launch and learn fast",
    description:
      "Go live with a focused workflow, review live conversations, and tighten prompts and routing rules based on real demand.",
  },
  {
    step: "04",
    title: "Scale into a system",
    description:
      "Expand into multi-location coverage, multilingual support, outbound follow-up, or white-label offers as the program proves ROI.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="section-divider" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="text-purple-400 text-sm font-semibold uppercase tracking-wider">
            How It Works
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-5">
            From strategy to <span className="gradient-text">live calls in four steps</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            This is not a generic template dump. We turn your sales and support
            process into a working voice workflow that your team can trust.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.step} className="relative">
              {index < steps.length - 1 && (
                <div className="absolute left-[calc(100%-1rem)] right-[-1rem] top-8 hidden h-px bg-gradient-to-r from-purple-500/40 to-transparent lg:block" />
              )}

              <div className="relative z-10 h-full rounded-3xl glass p-6">
                <span className="absolute right-5 top-4 text-5xl font-black text-purple-500/15">
                  {step.step}
                </span>
                <div className="mb-4 inline-flex rounded-full border border-purple-400/25 bg-purple-500/10 px-3 py-1 text-xs font-bold tracking-[0.2em] text-purple-200">
                  Step {step.step}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-sm leading-7">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
