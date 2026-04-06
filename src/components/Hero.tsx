import TrustBadges from "@/components/TrustBadges";

export default function Hero() {
  const highlights = [
    "24/7 inbound call handling",
    "Lead qualification and call routing",
    "Calendar booking and CRM sync",
    "White-label ready deployment",
  ];

  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pb-28 lg:pt-20">
      <div className="absolute inset-0">
        <div className="absolute left-0 top-10 h-72 w-72 rounded-full bg-purple-600/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-fuchsia-700/10 blur-3xl" />
      </div>

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm text-purple-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            White-label AI voice automation for modern teams
          </div>

          <h1 className="max-w-4xl text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
            Turn every call into a
            <span className="gradient-text"> booked appointment</span>,
            qualified lead, or resolved request.
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300 sm:text-xl">
            VoiceNex AI helps service businesses, multi-location teams, and
            agencies deploy production-ready AI voice agents that keep phones
            selling, booking, routing, and supporting customers around the clock.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="https://app.voicenexai.com"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-primary glow text-base sm:text-lg"
            >
              Get Started with VoiceNex AI
            </a>
            <a
              href="https://www.pulsyai.com/?via=hom"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-secondary text-base sm:text-lg"
            >
              Explore the Underlying Platform
            </a>
          </div>

          <TrustBadges className="mt-8" />

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <div key={item} className="rounded-2xl glass px-4 py-3 text-sm text-gray-200">
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 rounded-[2rem] bg-purple-700/10 blur-3xl" />
          <div className="relative rounded-[2rem] glass p-6 shadow-2xl shadow-black/40 sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-purple-300">
                  Live Voice Workflow
                </p>
                <h2 className="mt-2 text-2xl font-bold text-white">
                  From first ring to booked revenue
                </h2>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                AVAILABLE 24/7
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {[
                {
                  title: "Inbound answer in seconds",
                  body: "Greet callers instantly, capture intent, and reduce missed opportunities after hours.",
                },
                {
                  title: "Qualify and route automatically",
                  body: "Ask the right questions, tag urgency, and hand complex calls to a human with full context.",
                },
                {
                  title: "Book directly into your workflow",
                  body: "Connect calendars, CRMs, and follow-up flows so every call becomes an actionable next step.",
                },
              ].map((item, index) => (
                <div key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="mb-2 flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full gradient-bg text-xs font-bold text-white">
                      0{index + 1}
                    </span>
                    <h3 className="font-semibold text-white">{item.title}</h3>
                  </div>
                  <p className="text-sm leading-7 text-gray-300">{item.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-6 text-center">
              <div>
                <p className="text-2xl font-black text-purple-300">24/7</p>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Call coverage
                </p>
              </div>
              <div>
                <p className="text-2xl font-black text-purple-300">100+</p>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Languages supported
                </p>
              </div>
              <div>
                <p className="text-2xl font-black text-purple-300">1</p>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Partner delivery team
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
