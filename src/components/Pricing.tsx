const plans = [
  {
    name: "Pilot Launch",
    tag: "Best for first deployment",
    price: "Custom scope",
    period: "based on call flow",
    description: "A focused launch for one workflow, one offer, or one team that needs immediate call coverage.",
    features: [
      "Discovery and call-flow mapping",
      "One production-ready AI voice workflow",
      "Routing, intake, or booking setup",
      "Core analytics and iteration support",
    ],
    cta: "Request a pilot plan",
    popular: false,
  },
  {
    name: "Growth Automation",
    tag: "Most flexible",
    price: "Custom monthly",
    period: "based on volume and integrations",
    description: "For growing teams that want voice automation tied into calendars, CRM workflows, and multi-step follow-up.",
    features: [
      "Multiple call paths or departments",
      "CRM, calendar, and workflow connections",
      "Ongoing optimization based on live calls",
      "Support for scaling locations or campaigns",
    ],
    cta: "Discuss growth rollout",
    popular: true,
  },
  {
    name: "Partner / White-Label",
    tag: "Agency and operator friendly",
    price: "Custom partnership",
    period: "based on delivery model",
    description: "For agencies, consultants, and operators who want to package AI voice into their own retained offer.",
    features: [
      "White-label delivery positioning",
      "Partner-minded systems and support",
      "Repeatable deployment model for clients",
      "Powered by scalable white-label infrastructure",
    ],
    cta: "Explore partner fit",
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 relative">
      <div className="section-divider" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-purple-400 text-sm font-semibold uppercase tracking-wider">
            Plans
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-5">
            Choose the <span className="gradient-text">right rollout model</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We scope around your call volume, workflow complexity, integrations,
            and whether you are deploying for your own business or as a partner offer.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 flex flex-col ${
                plan.popular
                  ? "glass border-purple-500/50 glow"
                  : "glass"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="gradient-bg px-4 py-1.5 rounded-full text-white text-xs font-bold uppercase tracking-wider">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-purple-200">
                    {plan.tag}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                <p className="text-gray-400 text-sm">{plan.description}</p>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <p className="mt-2 text-sm text-gray-400">{plan.period}</p>
              </div>

              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-purple-400" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="https://app.voicenexai.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-3.5 rounded-full text-center font-semibold transition-all ${
                  plan.popular
                    ? "gradient-bg text-white hover:opacity-90 glow-sm"
                    : "bg-white/10 text-white hover:bg-white/20 border border-white/10"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm">
            Engagements are scoped around outcomes — not bloated seats, fake trials,
            or unnecessary platform sprawl.
          </p>
        </div>
      </div>
    </section>
  );
}
