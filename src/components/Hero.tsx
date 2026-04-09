import Image from "next/image";

const ArrowIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default function Hero() {
  const highlights = [
    "Cloud-Based Infrastructure",
    "API Integrations",
    "Knowledge Transfer & SOPs",
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1639322537228-f710d846310a?w=1920&q=80"
          alt="AI Technology Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-900/95 via-dark-900/85 to-dark-900/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-primary-500/20 text-primary-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-secondary-400 rounded-full animate-pulse" />
              AI Automation Specialist
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              <span className="bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
                Moltbot AI
              </span>{" "}
              Automation & Mentorship
            </h1>

            <p className="text-lg text-gray-300 mb-8 max-w-xl">
              Implementation and co-building of robust AI automation solutions for your enterprise.
              From cloud setup to API integrations, we ensure complete knowledge transfer and autonomy.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a href="#contact" className="gradient-button inline-flex items-center justify-center gap-2">
                Start Your Project
                <ArrowIcon />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-semibold py-3 px-8 rounded-lg hover:bg-white/10 transition-all"
              >
                Explore Services
              </a>
            </div>

            <div className="flex flex-wrap gap-4">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-gray-300 text-sm"
                >
                  <span className="text-secondary-400">
                    <CheckIcon />
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-2xl blur-xl" />
              <div className="relative bg-dark-800/80 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="space-y-3 font-mono text-sm">
                  <p className="text-secondary-400">// Moltbot AI Workflow</p>
                  <p className="text-gray-300">
                    <span className="text-primary-400">const</span> automation = {"{"}
                  </p>
                  <p className="text-gray-300 pl-4">
                    email: <span className="text-secondary-400">&quot;intelligent_responses&quot;</span>,
                  </p>
                  <p className="text-gray-300 pl-4">
                    reports: <span className="text-secondary-400">&quot;daily_weekly_monthly&quot;</span>,
                  </p>
                  <p className="text-gray-300 pl-4">
                    apis: <span className="text-secondary-400">[&quot;CRM&quot;, &quot;ERP&quot;, &quot;IoT&quot;]</span>,
                  </p>
                  <p className="text-gray-300 pl-4">
                    cloud: <span className="text-primary-400">true</span>
                  </p>
                  <p className="text-gray-300">{"}"}</p>
                  <p className="text-gray-400 mt-4">
                    <span className="text-primary-400">await</span> moltbot.
                    <span className="text-secondary-400">deploy</span>(automation);
                  </p>
                  <p className="text-green-400 flex items-center gap-2">
                    <CheckIcon /> System ready for operations
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
