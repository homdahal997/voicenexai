import TrustBadges from "@/components/TrustBadges";

export default function CTA() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="section-divider" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative overflow-hidden rounded-3xl">
          <div className="absolute inset-0 gradient-bg opacity-90" />
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-white/10 blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-black/20 blur-3xl translate-y-1/2 -translate-x-1/2" />
          </div>

          <div className="relative z-10 px-8 py-16 sm:px-16 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
                  Ready to turn your call flow into a revenue system?
                </h2>
                <p className="text-purple-100 text-lg mb-8 leading-relaxed">
                  If you want AI voice that actually fits your business model,
                  we should start with the workflow, not the hype.
                </p>

                <div className="space-y-3 mb-8">
                  {[
                    "Audit where calls are being missed or delayed",
                    "Define the exact booking, intake, and routing logic",
                    "Choose a pilot, growth rollout, or partner model",
                    "Launch with a white-label-ready delivery stack",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/80" />
                      <span className="text-white/90 text-sm">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="https://app.voicenexai.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-white text-purple-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all flex items-center justify-center gap-2"
                  >
                    Get Started
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </a>
                  <a
                    href="https://www.pulsyai.com/?via=hom"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                  >
                    Explore Platform Details
                  </a>
                </div>

                <TrustBadges inverse className="mt-8" />
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold text-white mb-2">
                  What happens next
                </h3>
                <p className="text-purple-100 text-sm mb-6">
                  Once you get started, the goal is to move quickly from interest to
                  a working voice workflow.
                </p>

                <div className="space-y-4">
                  {[
                    "Choose the workflow you want to launch first",
                    "Connect the key tools behind your call flow",
                    "Refine routing, booking, and qualification logic",
                    "Go live with a branded VoiceNex AI experience",
                  ].map((item, index) => (
                    <div key={item} className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm font-bold text-purple-700">
                        {index + 1}
                      </span>
                      <p className="text-sm leading-7 text-white/90">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
