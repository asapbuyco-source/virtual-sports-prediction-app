import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-950 text-white w-full">
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-gray-950/90 backdrop-blur-md border-b border-gray-800/50">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-900/30">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
              </svg>
            </div>
            <div className="flex items-center">
              <span className="text-lg font-black tracking-tight text-white">VANTAGE</span>
              <span className="text-lg font-black tracking-tight text-green-400">PREDICT</span>
            </div>
          </div>
          <button
            onClick={() => navigate("/login")}
            className="px-5 py-2 rounded-xl bg-green-600 hover:bg-green-500 text-white font-bold text-sm transition shadow-md shadow-green-900/30"
          >
            Get Started →
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="w-full pt-28 pb-24 px-4 sm:px-6">
        <div className="w-full max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-green-900/30 border border-green-700/40 rounded-full px-4 py-1.5 text-xs font-medium text-green-400">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"/>
            Built exclusively for BetPawa Virtual Leagues
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
            Smarter Predictions for<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">
              BetPawa Virtual Football
            </span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Vantage Predict applies RNG regression modelling, strength value analysis, and probability theory to help you identify smart betting patterns across Premier League, La Liga, and Serie A virtual leagues.
          </p>
          <div className="flex flex-wrap justify-center gap-2 text-xs text-gray-500">
            <span className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5">⚽ Premier League Virtual</span>
            <span className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5">🇪🇸 La Liga Virtual</span>
            <span className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5">🇮🇹 Serie A Virtual</span>
          </div>
          <div className="pt-2">
            <button
              onClick={() => navigate("/login")}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-500 hover:to-emerald-400 text-white font-extrabold text-base transition shadow-xl shadow-green-900/40 hover:-translate-y-0.5 duration-200"
            >
              🔮 Start Predicting Now
            </button>
            <p className="text-[10px] text-gray-600 mt-3 uppercase tracking-widest">Free to try · No card required</p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="w-full py-16 px-4 sm:px-6 bg-gray-900/40 border-y border-gray-800/50">
        <div className="w-full max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">How Vantage Predict Works</h2>
            <p className="text-gray-400 text-sm max-w-2xl mx-auto leading-relaxed">
              BetPawa Virtual leagues use a certified RNG algorithm constrained by team Strength Values (SV) and Allocated Result Percentages (ARpt). We analyse these patterns to find value.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { step: "01", title: "Select Your League", desc: "Choose from BetPawa's Premier League, La Liga, or Serie A virtual teams. Each league has its own distinct RNG profile and team strength distribution.", icon: "🏟️" },
              { step: "02", title: "Configure Your Analysis", desc: "Pick your matchup, enter recent form data, and optionally input BetPawa's live odds to enable value bet detection.", icon: "⚙️" },
              { step: "03", title: "Get Prediction Insights", desc: "Receive detailed match predictions with confidence scores, betting tips, H2H indicators, and activator alerts specific to BetPawa Virtual.", icon: "🔮" },
            ].map((f) => (
              <div key={f.step} className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-3 hover:border-green-800/50 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{f.icon}</span>
                  <span className="text-3xl font-extrabold text-green-600/30">{f.step}</span>
                </div>
                <h3 className="text-base font-bold text-white">{f.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="w-full py-16 px-4 sm:px-6">
        <div className="w-full max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Prediction Engine Features</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: "🧠", title: "RNG Regression Analysis", desc: "BetPawa Virtual uses pseudo-RNG constrained by team Strength Values. When a team deviates from its Allocated Result Percentage, our engine detects when the algorithm must statistically correct." },
              { icon: "⚡", title: "League Activator Detection", desc: "Every BetPawa Virtual league has Goal Activator teams that produce high-scoring matches. Our system identifies these teams and adjusts Over 2.5, Over 3.5, and BTTS probabilities accordingly." },
              { icon: "💰", title: "Value Bet Detection", desc: "Compare our model probabilities against BetPawa's live odds to find markets where the bookmaker systematically underprices an outcome — giving you an edge." },
              { icon: "📊", title: "Head-to-Head Indicators", desc: "Historical BetPawa Virtual matchup data reveals specific probability adjustments for certain team pairings that deviate from standard SV modelling." },
              { icon: "📈", title: "Form Momentum Analysis", desc: "Enter recent results to enable regression-to-mean analysis. Our engine detects scoring droughts and goal gluts to predict when the RNG is likely to correct." },
              { icon: "🎯", title: "Full Market Coverage", desc: "Get predictions across 1X2, Double Chance, Over/Under goals, Both Teams To Score, and more — all calibrated for BetPawa Virtual's league structure." },
            ].map((f) => (
              <div key={f.title} className="flex gap-4 bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-green-800/50 transition-colors">
                <span className="text-3xl shrink-0">{f.icon}</span>
                <div>
                  <h3 className="font-bold text-white mb-1.5">{f.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leagues */}
      <section className="w-full py-16 px-4 sm:px-6 bg-gray-900/40 border-y border-gray-800/50">
        <div className="w-full max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Supported BetPawa Virtual Leagues</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { name: "Premier League Virtual", emoji: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", desc: "20-team league modelled after the English Premier League. Features strong teams like Manchester City and Liverpool as Goal Activators.", teams: "20 Teams" },
              { name: "La Liga Virtual", emoji: "🇪🇸", desc: "Spanish top flight virtual league with Real Madrid and Barcelona as dominant forces and Villarreal as a Goal Activator.", teams: "10 Teams" },
              { name: "Serie A Virtual", emoji: "🇮🇹", desc: "Italian virtual league featuring Juventus, Inter Milan, and AC Milan as strong teams with multiple Goal Activators.", teams: "10 Teams" },
            ].map((l) => (
              <div key={l.name} className="bg-gray-900 border border-gray-800 rounded-2xl p-5 space-y-2 hover:border-green-800/50 transition-colors">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{l.emoji}</span>
                  <h3 className="font-bold text-white">{l.name}</h3>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">{l.desc}</p>
                <span className="inline-block text-[10px] text-green-400 font-bold uppercase tracking-widest bg-green-900/20 border border-green-800/30 rounded px-2 py-0.5">{l.teams}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full py-20 px-4 sm:px-6">
        <div className="w-full max-w-2xl mx-auto text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Ready to Gain an Edge on BetPawa?</h2>
          <p className="text-gray-400 text-sm leading-relaxed">Use Vantage Predict before your next BetPawa Virtual bet. Remember — this is an analysis tool, not a guarantee of outcomes.</p>
          <button
            onClick={() => navigate("/login")}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-500 hover:to-emerald-400 text-white font-extrabold text-base transition shadow-xl shadow-green-900/40 hover:-translate-y-0.5 duration-200"
          >
            🔮 Access the Predictor
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-gray-800 py-8 px-4">
        <div className="w-full max-w-5xl mx-auto text-center space-y-3">
          <div className="flex items-center justify-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
              </svg>
            </div>
            <span className="font-black text-sm tracking-tight">VANTAGE<span className="text-green-400">PREDICT</span></span>
          </div>
          <p className="text-xs text-gray-600 max-w-lg mx-auto">Vantage Predict is an independent analysis tool for BetPawa Virtual leagues. Not affiliated with BetPawa. For educational &amp; research purposes only · Gambling involves risk · Bet responsibly.</p>
        </div>
      </footer>
    </div>
  );
}