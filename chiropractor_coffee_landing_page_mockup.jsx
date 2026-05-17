export default function ChiropracticLandingPage() {
  return (
    <div className="min-h-screen bg-[#f6f4ee] text-[#1f2937] font-sans">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-green-200">
            Free Report + Complimentary Sample
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-8 text-[#1b4332]">
            Most patients feel great after an adjustment… but lose progress between visits.
          </h1>

          <p className="text-2xl text-gray-700 leading-relaxed mb-8">
            Here’s a simple way some clinics are reinforcing results using a daily habit patients already have.
          </p>

          <div className="bg-white rounded-3xl shadow-xl p-6 border border-[#d8d3c4] mb-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl mb-2">☕</div>
                <div className="font-bold text-[#1b4332]">Daily Habit</div>
                <p className="text-sm text-gray-600 mt-2">
                  Patients already drink coffee or tea every day.
                </p>
              </div>

              <div>
                <div className="text-3xl mb-2">⚡</div>
                <div className="font-bold text-[#1b4332]">Better Consistency</div>
                <p className="text-sm text-gray-600 mt-2">
                  Support focus, energy, and wellness between visits.
                </p>
              </div>

              <div>
                <div className="text-3xl mb-2">📈</div>
                <div className="font-bold text-[#1b4332]">Practice Growth</div>
                <p className="text-sm text-gray-600 mt-2">
                  Add a simple recurring wellness revenue stream.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[#1b4332] hover:bg-[#163826] text-white px-8 py-5 rounded-2xl text-lg font-bold shadow-xl transition-all">
              Get The Free Report + Sample
            </button>

            <button className="border border-[#1b4332] text-[#1b4332] hover:bg-[#e9f2ec] px-8 py-5 rounded-2xl text-lg font-semibold transition-all">
              Learn More
            </button>
          </div>
        </div>

        {/* Product / Report Mockup */}
        <div className="flex justify-center relative">
          <div className="absolute inset-0 bg-[#c8a951] blur-3xl opacity-20 rounded-full"></div>

          <div className="relative bg-white rounded-[2rem] shadow-2xl border border-[#d8d3c4] p-8 max-w-md">
            <div className="bg-[#1b4332] text-white rounded-2xl p-8 mb-6">
              <div className="text-sm uppercase tracking-widest text-[#c8a951] mb-3 font-semibold">
                Chiropractor Wellness Report
              </div>

              <h2 className="text-4xl font-extrabold leading-tight mb-4">
                Why Patients Regress Between Visits
              </h2>

              <p className="text-white/80 leading-relaxed">
                A practical insight for clinics looking to improve patient consistency.
              </p>
            </div>

            <div className="space-y-4 text-gray-700">
              <div className="flex items-start gap-3">
                <div className="text-[#1b4332] text-xl">✔</div>
                <p>Simple wellness strategy patients actually stick with</p>
              </div>

              <div className="flex items-start gap-3">
                <div className="text-[#1b4332] text-xl">✔</div>
                <p>Supports daily consistency without adding complexity</p>
              </div>

              <div className="flex items-start gap-3">
                <div className="text-[#1b4332] text-xl">✔</div>
                <p>Potential recurring revenue opportunity for clinics</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-white py-20 px-6 border-y border-[#e5dfd1]">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1b4332] mb-8">
            The Problem Isn't Your Treatment.
          </h2>

          <p className="text-2xl text-gray-700 leading-relaxed max-w-4xl mx-auto">
            Patients often struggle because their daily habits don’t support the care they’re receiving in your office.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-14">
            {[
              {
                title: 'Energy Crashes',
                desc: 'Patients lose momentum and fall back into unhealthy routines.'
              },
              {
                title: 'Poor Consistency',
                desc: 'Good intentions fade between appointments.'
              },
              {
                title: 'Low Compliance',
                desc: 'Complex wellness routines are difficult to maintain.'
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-[#f6f4ee] p-8 rounded-3xl shadow-lg border border-[#e5dfd1]">
                <h3 className="text-2xl font-bold text-[#1b4332] mb-4">{item.title}</h3>
                <p className="text-gray-700 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block bg-[#c8a951]/20 text-[#8b6b1d] px-4 py-2 rounded-full text-sm font-semibold mb-6">
              The Simple Shift
            </div>

            <h2 className="text-5xl font-extrabold text-[#1b4332] leading-tight mb-8">
              Replace Instead Of Add.
            </h2>

            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Instead of asking patients to adopt complicated wellness routines, some clinics are simply upgrading a habit patients already have: coffee and tea.
            </p>

            <div className="space-y-5">
              {[
                'No new routine required',
                'Easy patient adoption',
                'Supports focus and daily wellness',
                'Simple recurring revenue stream'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-md border border-[#e5dfd1]">
                  <div className="bg-[#1b4332] text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
                    ✓
                  </div>
                  <div className="text-lg font-medium text-gray-800">{item}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#1b4332] rounded-[2rem] p-10 shadow-2xl text-white">
            <h3 className="text-4xl font-bold mb-6">
              Get The Free Report + Sample
            </h3>

            <p className="text-white/80 text-lg leading-relaxed mb-8">
              Discover how clinics are testing this simple strategy with patients — without complicated systems or inventory headaches.
            </p>

            <div className="space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-5 rounded-2xl bg-white/10 border border-white/20 placeholder-white/60 text-white"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full p-5 rounded-2xl bg-white/10 border border-white/20 placeholder-white/60 text-white"
              />

              <input
                type="text"
                placeholder="Clinic Name"
                className="w-full p-5 rounded-2xl bg-white/10 border border-white/20 placeholder-white/60 text-white"
              />

              <button className="w-full bg-[#c8a951] hover:bg-[#b79643] text-[#1b4332] py-5 rounded-2xl text-xl font-extrabold shadow-xl transition-all">
                Send Me The Free Report
              </button>
            </div>

            <p className="text-sm text-white/60 mt-6 text-center">
              No pressure. No complicated setup. Just a simple wellness idea worth exploring.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
