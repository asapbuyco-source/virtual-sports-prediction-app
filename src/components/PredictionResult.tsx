import { useState } from "react";
import type { MatchPrediction } from "../engine/predictor";
import type { Team } from "../data/teamsData";
import { ProbBar, Tag, CircularProgress } from "./PredictionShared";

interface Props {
  prediction: MatchPrediction;
  homeTeam: Team;
  awayTeam: Team;
}

export function PredictionResult({ prediction, homeTeam, awayTeam }: Props) {
  const [activeTab, setActiveTab] = useState<"tips" | "signals" | "stats">("tips");
  const confidenceColor = (c: number) => c >= 75 ? "#22c55e" : c >= 60 ? "#eab308" : "#ef4444";

  const handleShare = () => {
    const text = `🏆 VANTAGE PREDICT
⚽ ${homeTeam.name} vs ${awayTeam.name}
🔮 Score Prediction: ${prediction.predictedScore}
📈 Top Tip: ${prediction.tips[0].pick} (${prediction.tips[0].confidence}%)
💡 Value: ${prediction.valueRating}
Get your virtual predictions at vantagepredict.com`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Score Header */}
      <div className="glass-card p-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -ml-10 -mb-10 pointer-events-none" />
        
        <div className="flex items-center justify-between flex-wrap gap-4 relative z-10">
          <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
            <div className="text-center w-20">
              <div className="text-3xl filter drop-shadow-md">{homeTeam.emoji}</div>
              <div className="text-sm font-bold mt-2 text-white">{homeTeam.shortName}</div>
              <div className="text-[9px] text-gray-500 uppercase tracking-widest mt-0.5">{homeTeam.category}</div>
            </div>
            <div className="text-center px-2">
              <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-br from-green-400 to-emerald-300 drop-shadow-sm stat-value tracking-wider">
                {prediction.predictedScore}
              </div>
              <div className="text-[10px] text-green-500/80 font-bold tracking-widest uppercase mt-1">Predicted</div>
              <div className="text-[10px] text-gray-500 font-mono mt-0.5">xG {prediction.expectedGoals}</div>
            </div>
            <div className="text-center w-20">
              <div className="text-3xl filter drop-shadow-md">{awayTeam.emoji}</div>
              <div className="text-sm font-bold mt-2 text-white">{awayTeam.shortName}</div>
              <div className="text-[9px] text-gray-500 uppercase tracking-widest mt-0.5">{awayTeam.category}</div>
            </div>
          </div>
          
          <div className="flex flex-col gap-2 items-end w-full sm:w-auto">
            <div className="flex gap-2">
              <Tag text={`${prediction.valueRating} VALUE`} variant={prediction.valueRating === "HIGH" ? "SAFE" : prediction.valueRating === "MEDIUM" ? "VALUE" : "RISKY"} />
              <Tag text={`${prediction.riskLevel} RISK`} variant={prediction.riskLevel === "LOW" ? "SAFE" : prediction.riskLevel === "MEDIUM" ? "VALUE" : "RISKY"} />
            </div>
            {prediction.activatorAlert && <Tag text="⚡ ACTIVATOR MATCH" variant="VALUE" />}
            <button onClick={handleShare} className="mt-1 flex items-center gap-1.5 px-3 py-1.5 bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] rounded-lg text-[11px] font-bold tracking-wide transition border border-[#25D366]/30">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
              </svg>
              Share Pick
            </button>
          </div>
        </div>
        
        <div className="mt-5 pt-4 border-t border-gray-800/50">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-gray-400 font-medium">Model Confidence</span>
            <span className="stat-value" style={{ color: confidenceColor(prediction.confidence) }}>{prediction.confidence}%</span>
          </div>
          <div className="w-full bg-gray-900 rounded-full h-1.5 overflow-hidden shadow-inner">
            <div className="h-1.5 rounded-full progress-bar-glow" style={{ width: `${prediction.confidence}%`, background: `linear-gradient(90deg, ${confidenceColor(prediction.confidence)}, #86efac)` }} />
          </div>
        </div>
      </div>

      {/* Probabilities */}
      <div className="glass-card p-5">
        <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-5 flex items-center gap-2">
          <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></svg>
          Result Probabilities
        </h3>
        <div className="flex justify-around flex-wrap gap-4">
          <CircularProgress value={prediction.homeWinProb} label={`${homeTeam.shortName} Win`} color="#22c55e" />
          <CircularProgress value={prediction.drawProb} label="Draw" color="#eab308" />
          <CircularProgress value={prediction.awayWinProb} label={`${awayTeam.shortName} Win`} color="#ef4444" />
        </div>
      </div>

      <div className="glass-card p-5">
        <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
          <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>
          Goals Market
        </h3>
        <div className="space-y-4">
          <ProbBar label="Over 1.5 Goals" value={prediction.over15Prob} color="#22c55e" />
          <ProbBar label="Over 2.5 Goals" value={prediction.over25Prob} color="#3b82f6" />
          <ProbBar label="Over 3.5 Goals" value={prediction.over35Prob} color="#a855f7" />
          <ProbBar label="Both Teams To Score" value={prediction.bttsProb} color="#f97316" />
        </div>
      </div>

      {/* Tabs */}
      <div className="glass-card overflow-hidden flex flex-col">
        <div className="flex border-b border-gray-800/60 bg-gray-900/40">
          {(["tips", "signals", "stats"] as const).map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3.5 text-[11px] font-bold uppercase tracking-widest transition relative ${activeTab === tab ? "text-green-400" : "text-gray-500 hover:text-gray-300"}`}>
              {tab === "tips" ? "Bet Tips" : tab === "signals" ? "Signals" : "Stats"}
              {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-500 shadow-[0_-2px_8px_rgba(34,197,94,0.5)]" />}
            </button>
          ))}
        </div>
        
        <div className="p-4 sm:p-5 bg-gray-900/10 min-h-[250px]">
          {activeTab === "tips" && (
            <div className="space-y-3">
              {prediction.tips.map((tip, i) => (
                <div key={i} className={`rounded-xl p-4 border transition-all duration-300 hover:shadow-lg animate-fade-in-up stagger-${i+1} ${
                  tip.tag === "SAFE" ? "bg-green-500/5 border-green-500/20 hover:border-green-500/40 hover:bg-green-500/10" : 
                  tip.tag === "VALUE" ? "bg-yellow-500/5 border-yellow-500/20 hover:border-yellow-500/40 hover:bg-yellow-500/10" : 
                  "bg-red-500/5 border-red-500/20 hover:border-red-500/40 hover:bg-red-500/10"
                }`}>
                  <div className="flex items-start justify-between flex-wrap gap-2">
                    <div>
                      <p className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">{tip.market}</p>
                      <p className="font-bold text-white text-sm mt-1">{tip.pick}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <Tag text={tip.tag} variant={tip.tag} />
                      <p className="stat-value text-base" style={{ color: confidenceColor(tip.confidence) }}>{tip.confidence}%</p>
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-400 mt-3 leading-relaxed border-t border-gray-800/50 pt-2">{tip.reasoning}</p>
                </div>
              ))}
            </div>
          )}
          
          {activeTab === "signals" && (
            <div className="space-y-2 animate-fade-in">
              {prediction.signals.length === 0 && <p className="text-gray-500 text-sm text-center py-8">No special signals detected. Enter form data for deeper analysis.</p>}
              {prediction.signals.map((s, i) => (
                <div key={i} className={`rounded-lg px-4 py-3 text-[11px] leading-relaxed border flex gap-3 items-start animate-fade-in-up stagger-${i+1} ${
                  s.includes("VALUE") ? "bg-yellow-500/10 border-yellow-500/20 text-yellow-200" :
                  s.includes("ACTIVATOR") ? "bg-purple-500/10 border-purple-500/20 text-purple-200" :
                  s.includes("regression") || s.includes("cooling") ? "bg-blue-500/10 border-blue-500/20 text-blue-200" :
                  "bg-gray-800/40 border-gray-700/50 text-gray-300"
                }`}>
                  <span className="text-base mt-0.5 shrink-0">{s.split(" ")[0]}</span>
                  <span>{s.substring(s.indexOf(" ") + 1)}</span>
                </div>
              ))}
              <div className="mt-4 bg-blue-900/10 border border-blue-500/20 rounded-lg p-3 flex gap-3">
                <svg className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <p className="text-[10px] text-blue-300/80 leading-relaxed">
                  <strong>Algorithm Note:</strong> VFL uses pseudo-RNG constrained by team Strength Values and Allocated Result Percentages. Significant deviations from ARpt create statistical pressure for the algorithm to regress.
                </p>
              </div>
            </div>
          )}
          
          {activeTab === "stats" && (
            <div className="space-y-4 animate-fade-in">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Home SV", value: homeTeam.strengthValue, color: "#22c55e" },
                  { label: "Away SV", value: awayTeam.strengthValue, color: "#ef4444" },
                  { label: "Home Attack (GP)", value: homeTeam.goalPower, color: "#3b82f6" },
                  { label: "Away Attack (GP)", value: awayTeam.goalPower, color: "#f97316" },
                  { label: "Home Defense", value: homeTeam.defensePower, color: "#22c55e" },
                  { label: "Away Defense", value: awayTeam.defensePower, color: "#ef4444" },
                ].map((stat, i) => (
                  <div key={stat.label} className={`bg-gray-800/40 border border-gray-700/30 rounded-lg p-3 space-y-2 animate-fade-in-up stagger-${i+1}`}>
                    <div className="flex justify-between text-[11px] font-medium">
                      <span className="text-gray-400">{stat.label}</span>
                      <span className="stat-value" style={{ color: stat.color }}>{stat.value}</span>
                    </div>
                    <div className="w-full bg-gray-900 rounded-full h-1.5 shadow-inner">
                      <div className="h-1.5 rounded-full" style={{ width: `${stat.value}%`, background: stat.color }} />
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Radar/Comparison visual (CSS based) */}
              <div className="bg-gray-800/30 border border-gray-700/30 rounded-lg p-4 mt-2">
                <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3 text-center">Strength Matchup</h4>
                <div className="flex justify-between items-center px-4">
                  <div className="text-center w-1/3">
                    <div className="stat-value text-green-400 text-lg">{homeTeam.strengthValue}</div>
                    <div className="text-[9px] text-gray-500 uppercase">Overall SV</div>
                  </div>
                  <div className="w-1/3 flex flex-col items-center justify-center gap-1">
                    <div className="text-[10px] text-gray-400 font-bold uppercase">Diff</div>
                    <div className={`stat-value text-sm px-2 py-0.5 rounded ${homeTeam.strengthValue > awayTeam.strengthValue ? 'bg-green-500/20 text-green-400' : homeTeam.strengthValue < awayTeam.strengthValue ? 'bg-red-500/20 text-red-400' : 'bg-gray-700 text-gray-300'}`}>
                      {Math.abs(homeTeam.strengthValue - awayTeam.strengthValue)}
                    </div>
                  </div>
                  <div className="text-center w-1/3">
                    <div className="stat-value text-red-400 text-lg">{awayTeam.strengthValue}</div>
                    <div className="text-[9px] text-gray-500 uppercase">Overall SV</div>
                  </div>
                </div>
              </div>

              {prediction.formAnalysis && (
                <div className="bg-gray-800/40 border border-gray-700/30 rounded-lg p-3">
                  <p className="text-[9px] text-gray-500 uppercase tracking-widest font-bold mb-1.5">Form Summary</p>
                  <p className="text-[11px] text-gray-300 font-mono">{prediction.formAnalysis}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
