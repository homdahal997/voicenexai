const faqs = [
  {
    question: "How quickly can we launch?",
    answer:
      "That depends on how complex your workflow is, but focused deployments can move quickly once the call path, routing logic, and booking rules are clear.",
  },
  {
    question: "Can this use our existing business number?",
    answer:
      "In many cases, yes. Existing numbers can often be forwarded or integrated into the workflow, depending on your current setup and routing requirements.",
  },
  {
    question: "What kinds of calls are the best fit?",
    answer:
      "The best fits are high-intent inbound calls such as bookings, lead qualification, intake, routing, after-hours coverage, and repetitive support requests.",
  },
  {
    question: "What happens when a human should step in?",
    answer:
      "You can define escalation paths for transfers, callback requests, and exception handling so your team receives the call with better context instead of a cold handoff.",
  },
  {
    question: "Can you connect calendars, CRM tools, or follow-up workflows?",
    answer:
      "Yes — integrations are part of the rollout conversation. The exact scope depends on which tools you use and how tightly you want the call flow connected to the rest of your funnel.",
  },
  {
    question: "Is this only for direct businesses, or can agencies offer it too?",
    answer:
      "It can work both ways. VoiceNex AI is positioned to serve direct businesses and also fits agency or partner models that want to package AI voice into a broader service offer.",
  },
  {
    question: "Do you support multi-location or multilingual setups?",
    answer:
      "Those setups can be scoped, especially when routing rules, locations, and language requirements are defined up front during the planning phase.",
  },
  {
    question: "How is pricing structured?",
    answer:
      "Pricing is based on the delivery model — things like call volume, complexity, integrations, and whether the engagement is a pilot, growth rollout, or partner deployment.",
  },
  {
    question: "What powers VoiceNex AI behind the scenes?",
    answer:
      "VoiceNex AI is presented as a white-label experience, with supporting infrastructure powered by PulsyAI. That lets the front-end brand stay focused on VoiceNex AI while still using proven backend systems.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 relative">
      <div className="section-divider" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-purple-400 text-sm font-semibold uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-5">
            Got <span className="gradient-text">Questions?</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Straight answers for operators, founders, and partner-minded teams.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              open={index === 0}
              className="rounded-2xl glass px-5 py-4"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-left text-white font-medium">
                <span>{faq.question}</span>
                <span className="text-purple-300">+</span>
              </summary>
              <p className="pt-4 text-sm leading-7 text-gray-400">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
