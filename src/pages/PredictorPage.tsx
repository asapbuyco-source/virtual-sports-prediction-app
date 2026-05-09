import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ALL_LEAGUES, EPL_TEAMS } from "../data/teamsData";
import { predict } from "../engine/predictor";
import type { FormEntry, MatchPrediction } from "../engine/predictor";
import { useAuth } from "../contexts/AuthContext";
import { PredictorSetup } from "../components/PredictorSetup";
import { PredictionResult } from "../components/PredictionResult";

export default function PredictorPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [selectedLeague, setSelectedLeague] = useState("EPL");
  const [homeTeamId, setHomeTeamId] = useState("MNC");
  const [awayTeamId, setAwayTeamId] = useState("EVE");
  const [homeForm, setHomeForm] = useState<FormEntry[]>([]);
  const [awayForm, setAwayForm] = useState<FormEntry[]>([]);
  const [matchdayPos, setMatchdayPos] = useState(1);
  const [oddsHome, setOddsHome] = useState("");
  const [oddsX, setOddsX] = useState("");
  const [oddsAway, setOddsAway] = useState("");
  const [result, setResult] = useState<MatchPrediction | null>(null);
  const [loading, setLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("vantage_history");
    if (saved) {
      try { setHistory(JSON.parse(saved)); } catch (e) { /* ignore */ }
    }
  }, []);

  const leagueTeams = useMemo(() => ALL_LEAGUES.find((l) => l.id === selectedLeague)?.teams ?? EPL_TEAMS, [selectedLeague]);
  const homeTeam = useMemo(() => leagueTeams.find((t) => t.id === homeTeamId) ?? leagueTeams[0], [leagueTeams, homeTeamId]);
  const awayTeam = useMemo(() => leagueTeams.find((t) => t.id === awayTeamId) ?? leagueTeams[1], [leagueTeams, awayTeamId]);

  const handlePredict = () => {
    if (homeTeamId === awayTeamId) return;
    setLoading(true);
    setResult(null);
    setShowHistory(false);
    setTimeout(() => {
      const pred = predict(homeTeam, awayTeam, homeForm, awayForm, matchdayPos,
        oddsHome ? parseFloat(oddsHome) : undefined,
        oddsX ? parseFloat(oddsX) : undefined,
        oddsAway ? parseFloat(oddsAway) : undefined);
      setResult(pred);
      setLoading(false);
      const histItem = { id: Date.now(), date: new Date().toISOString(), league: selectedLeague, home: homeTeam.shortName, away: awayTeam.shortName, score: pred.predictedScore, tip: pred.tips[0].pick, confidence: pred.confidence };
      const newHist = [histItem, ...history].slice(0, 10);
      setHistory(newHist);
      localStorage.setItem("vantage_history", JSON.stringify(newHist));
    }, 1200);
  };

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const displayName = user?.displayName || user?.email?.split("@")[0] || "User";
  const initials = displayName.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen w-full bg-gray-950 text-white pb-20 sm:pb-6">
      <header className="sticky top-0 z-50 bg-gray-950/80 backdrop-blur-xl border-b border-gray-800/80 shadow-sm">
        <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 via-transparent to-blue-500/5 pointer-events-none" />
        <div className="max-w-5xl mx-auto px-3 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-2 relative z-10">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shrink-0 shadow-lg shadow-green-500/20 border border-green-400/30">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
              </svg>
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-black tracking-tight text-white leading-tight truncate">
                VANTAGE <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">PREDICT</span>
              </h1>
              <p className="text-[8px] sm:text-[9px] text-green-400/80 font-bold tracking-widest uppercase hidden xs:block">Analysis Engine Active</p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="hidden sm:flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-gray-400 hover:text-white transition px-2 py-1.5 rounded-lg hover:bg-gray-800/50"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              History
            </button>
            <div className="h-6 w-px bg-gray-800 hidden sm:block" />
            <div className="flex items-center gap-2">
              {user?.photoURL ? (
                <img src={user.photoURL} alt={displayName} className="w-8 h-8 rounded-lg object-cover border border-gray-700 hidden sm:block" />
              ) : (
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-600 to-emerald-500 flex items-center justify-center text-xs font-bold text-white shrink-0 hidden sm:flex border border-green-500/30">
                  {initials}
                </div>
              )}
              <div className="text-right hidden md:block">
                <p className="text-xs font-bold text-white truncate max-w-[120px]">{displayName}</p>
                <p className="text-[10px] text-green-400">PRO Plan</p>
              </div>
              <button
                onClick={handleLogout}
                className="w-8 h-8 rounded-lg bg-gray-900 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-500 transition shadow-sm shrink-0"
                title="Logout"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-3 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-6 safe-bottom">
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-xs text-yellow-200/90 flex gap-2 sm:gap-3 shadow-sm">
          <span className="text-base sm:text-lg shrink-0 mt-0.5">⚠️</span>
          <div className="leading-relaxed">
            <strong className="text-yellow-400">Educational Tool Only.</strong> VFL outcomes are driven by certified RNG algorithms. No tool can guarantee wins. Always gamble responsibly.
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6">
          <div className="lg:col-span-2 space-y-4">
            <PredictorSetup
              selectedLeague={selectedLeague} setSelectedLeague={setSelectedLeague}
              homeTeamId={homeTeamId} setHomeTeamId={setHomeTeamId}
              awayTeamId={awayTeamId} setAwayTeamId={setAwayTeamId}
              homeForm={homeForm} setHomeForm={setHomeForm}
              awayForm={awayForm} setAwayForm={setAwayForm}
              matchdayPos={matchdayPos} setMatchdayPos={setMatchdayPos}
              oddsHome={oddsHome} setOddsHome={setOddsHome}
              oddsX={oddsX} setOddsX={setOddsX}
              oddsAway={oddsAway} setOddsAway={setOddsAway}
              homeTeam={homeTeam} awayTeam={awayTeam}
              leagueTeams={leagueTeams}
              onResetResult={() => setResult(null)}
            />
            <button
              onClick={handlePredict}
              disabled={loading || homeTeamId === awayTeamId}
              className="w-full py-3.5 sm:py-4 btn-primary flex items-center justify-center gap-2 group"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-5 h-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                  </svg>
                  <span className="text-sm sm:text-base">Analysing...</span>
                </>
              ) : (
                <>
                  <span className="text-xl group-hover:scale-110 transition-transform">🔮</span>
                  <span className="tracking-wide text-sm sm:text-base">PREDICT MATCH</span>
                </>
              )}
            </button>
          </div>

          <div className="lg:col-span-3 space-y-4">
            {showHistory && !loading && !result ? (
              <div className="glass-card p-4 sm:p-6 animate-fade-in-up">
                <div className="flex items-center justify-between mb-4 sm:mb-6 border-b border-gray-800 pb-3 sm:pb-4">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    Prediction History
                  </h3>
                  <button onClick={() => setShowHistory(false)} className="text-[10px] font-bold text-gray-500 uppercase tracking-widest hover:text-white transition">Close</button>
                </div>
                {history.length === 0 ? (
                  <p className="text-sm text-gray-500 text-center py-10">No past predictions found.</p>
                ) : (
                  <div className="space-y-3">
                    {history.map((h: any) => (
                      <div key={h.id} className="bg-gray-800/40 border border-gray-700/50 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
                        <div className="min-w-0">
                          <p className="text-[9px] text-gray-500 uppercase tracking-widest font-bold mb-1 truncate">{new Date(h.date).toLocaleString()} · {h.league}</p>
                          <p className="font-bold text-sm text-white">{h.home} vs {h.away}</p>
                        </div>
                        <div className="flex items-center gap-4 bg-gray-900/50 px-3 py-2 rounded-lg border border-gray-800 shrink-0">
                          <div className="text-center">
                            <p className="text-[9px] text-gray-500 uppercase tracking-widest">Score</p>
                            <p className="font-black text-green-400 stat-value">{h.score}</p>
                          </div>
                          <div className="w-px h-6 bg-gray-700" />
                          <div className="text-center">
                            <p className="text-[9px] text-gray-500 uppercase tracking-widest">Conf</p>
                            <p className="font-bold text-white stat-value">{h.confidence}%</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : !result && !loading ? (
              <div className="glass-card p-6 sm:p-12 flex flex-col items-center justify-center text-center gap-5 min-h-[300px] sm:min-h-[400px] lg:h-full animate-fade-in-up">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/20 animate-pulse-glow">
                  <div className="text-4xl sm:text-5xl">🔮</div>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Ready to Analyse</h3>
                  <p className="text-gray-400 text-sm max-w-sm mx-auto leading-relaxed">Select teams, enter form data, and hit Predict Match to run the RNG regression engine.</p>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:gap-3 w-full max-w-xs sm:max-w-sm mt-2">
                  {["RNG Regression Model", "Strength Value Engine", "H2H Indicator System", "Value Bet Detection"].map((f) => (
                    <div key={f} className="bg-gray-800/50 border border-gray-700/50 rounded-lg px-2 sm:px-3 py-2 text-[10px] sm:text-xs font-medium text-gray-300 uppercase tracking-wider">{f}</div>
                  ))}
                </div>
              </div>
            ) : loading ? (
              <div className="glass-card p-8 sm:p-10 flex flex-col items-center justify-center min-h-[300px] sm:min-h-[400px] lg:h-full gap-6 animate-fade-in">
                <div className="relative">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-gray-800" />
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-green-500 border-t-transparent animate-spin absolute top-0 left-0" style={{ animationDuration: "1s" }} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg sm:text-xl">⚡</span>
                  </div>
                </div>
                <div className="text-center space-y-1">
                  <p className="text-green-400 font-bold tracking-wide">Analysing Algorithm...</p>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Calculating Poisson Distributions</p>
                </div>
              </div>
            ) : (
              <PredictionResult prediction={result!} homeTeam={homeTeam} awayTeam={awayTeam} />
            )}
          </div>
        </div>
      </main>

      <button
        onClick={() => setShowHistory(!showHistory)}
        className="sm:hidden fixed bottom-4 right-4 z-40 w-12 h-12 bg-gray-800 border border-gray-700 text-white rounded-full flex items-center justify-center shadow-xl transition-transform active:scale-95"
        style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      </button>
    </div>
  );
}