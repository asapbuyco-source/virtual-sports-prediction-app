import { FormEntry } from "../engine/predictor";
import { FormBuilder } from "./PredictionShared";
import { ALL_LEAGUES, Team } from "../data/teamsData";

interface Props {
  selectedLeague: string;
  setSelectedLeague: (id: string) => void;
  homeTeamId: string;
  setHomeTeamId: (id: string) => void;
  awayTeamId: string;
  setAwayTeamId: (id: string) => void;
  homeForm: FormEntry[];
  setHomeForm: (f: FormEntry[]) => void;
  awayForm: FormEntry[];
  setAwayForm: (f: FormEntry[]) => void;
  matchdayPos: number;
  setMatchdayPos: (v: number) => void;
  oddsHome: string;
  setOddsHome: (v: string) => void;
  oddsX: string;
  setOddsX: (v: string) => void;
  oddsAway: string;
  setOddsAway: (v: string) => void;
  homeTeam: Team;
  awayTeam: Team;
  leagueTeams: Team[];
  onResetResult: () => void;
}

export function PredictorSetup({
  selectedLeague, setSelectedLeague,
  homeTeamId, setHomeTeamId,
  awayTeamId, setAwayTeamId,
  homeForm, setHomeForm,
  awayForm, setAwayForm,
  matchdayPos, setMatchdayPos,
  oddsHome, setOddsHome,
  oddsX, setOddsX,
  oddsAway, setOddsAway,
  homeTeam, awayTeam,
  leagueTeams, onResetResult
}: Props) {

  const handleSwap = () => {
    const tempHomeId = homeTeamId;
    setHomeTeamId(awayTeamId);
    setAwayTeamId(tempHomeId);
    
    // Also swap forms
    const tempHomeForm = [...homeForm];
    setHomeForm(awayForm);
    setAwayForm(tempHomeForm);
    
    onResetResult();
  };

  return (
    <div className="space-y-4">
      <div className="glass-card p-5 space-y-4 animate-fade-in-up stagger-1">
        <h2 className="text-[11px] font-bold text-green-400 uppercase tracking-widest flex items-center gap-2">
          <span className="text-base">🏟️</span> Select League
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {ALL_LEAGUES.map((l) => (
            <button 
              key={l.id} 
              onClick={() => { 
                setSelectedLeague(l.id); 
                const t = l.teams; 
                setHomeTeamId(t[0].id); 
                setAwayTeamId(t[1].id); 
                setHomeForm([]);
                setAwayForm([]);
                onResetResult(); 
              }}
              className={`py-2 px-1 rounded-xl text-[10px] sm:text-xs font-bold transition shadow-sm border ${
                selectedLeague === l.id 
                  ? "bg-green-600 text-white border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.3)]" 
                  : "bg-gray-800 text-gray-400 border-gray-700 hover:bg-gray-700 hover:text-white"
              }`}
            >
              <div className="flex flex-col items-center gap-1">
                <span className="text-lg">{l.teams[0].emoji}</span>
                <span className="text-center truncate w-full px-1">{l.id}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card p-5 space-y-5 animate-fade-in-up stagger-2 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gray-800/30 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
        
        <h2 className="text-[11px] font-bold text-green-400 uppercase tracking-widest flex items-center gap-2">
          <span className="text-base">🆚</span> Match Setup
        </h2>
        
        <div className="space-y-1.5 relative z-10">
          <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">🏠 Home Team</label>
          <div className="relative">
            <select 
              value={homeTeamId} 
              onChange={(e) => { setHomeTeamId(e.target.value); onResetResult(); }}
              className="w-full bg-gray-900 border border-gray-700 rounded-xl pl-9 sm:pl-10 pr-4 py-3 text-sm font-medium text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50 transition shadow-inner"
            >
              {leagueTeams.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-lg sm:text-xl pointer-events-none">
              {leagueTeams.find(t => t.id === homeTeamId)?.emoji}
            </div>
          </div>
        </div>
        
        <div className="relative flex items-center justify-center py-2 z-10">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-800/60"></div>
          </div>
          <button 
            onClick={handleSwap}
            className="relative bg-gray-900 border border-gray-700 hover:border-green-500 hover:text-green-400 w-10 h-10 rounded-full text-gray-400 transition flex items-center justify-center shadow-lg transform hover:rotate-180 duration-300"
            title="Swap Teams"
          >
            ⇅
          </button>
        </div>
        
        <div className="space-y-1.5 relative z-10">
          <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">✈️ Away Team</label>
          <div className="relative">
            <select 
              value={awayTeamId} 
              onChange={(e) => { setAwayTeamId(e.target.value); onResetResult(); }}
              className="w-full bg-gray-900 border border-gray-700 rounded-xl pl-9 sm:pl-10 pr-4 py-3 text-sm font-medium text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50 transition shadow-inner"
            >
              {leagueTeams.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-lg sm:text-xl pointer-events-none">
              {leagueTeams.find(t => t.id === awayTeamId)?.emoji}
            </div>
          </div>
        </div>
        
        <div className="pt-2 space-y-2 relative z-10">
          <label className="flex justify-between items-center text-[10px] text-gray-400 font-bold uppercase tracking-widest">
            <span>🗓️ Matchday Position</span>
            <span className="text-white bg-gray-800 px-2 py-0.5 rounded border border-gray-700 stat-value text-xs">{matchdayPos}</span>
          </label>
          <input type="range" min={1} max={10} value={matchdayPos} onChange={(e) => { setMatchdayPos(parseInt(e.target.value)); onResetResult(); }} />
          <p className="text-[9px] text-gray-500 uppercase tracking-widest">Positions 2,3,5,6 are statistically productive</p>
        </div>
      </div>

      <div className="glass-card p-5 space-y-5 animate-fade-in-up stagger-3">
        <h2 className="text-[11px] font-bold text-green-400 uppercase tracking-widest flex items-center gap-2">
          <span className="text-base">📋</span> Recent Form <span className="text-[9px] font-normal text-gray-500 ml-auto capitalize">(Optional)</span>
        </h2>
        <FormBuilder label={homeTeam.name} form={homeForm} setForm={(f) => { setHomeForm(f); onResetResult(); }} />
        <div className="border-t border-gray-800/60 pt-4">
          <FormBuilder label={awayTeam.name} form={awayForm} setForm={(f) => { setAwayForm(f); onResetResult(); }} />
        </div>
      </div>

      <div className="glass-card p-5 space-y-4 animate-fade-in-up stagger-4">
        <h2 className="text-[11px] font-bold text-green-400 uppercase tracking-widest flex items-center gap-2">
          <span className="text-base">💰</span> Bookmaker Odds <span className="text-[9px] font-normal text-gray-500 ml-auto capitalize">(Optional)</span>
        </h2>
        <p className="text-[10px] text-gray-500 leading-snug">Enter live BetPawa odds to detect <strong className="text-yellow-500">VALUE</strong> bets where the algorithm finds bookmaker mispricing.</p>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {[
            { label: "Home (1)", value: oddsHome, set: setOddsHome }, 
            { label: "Draw (X)", value: oddsX, set: setOddsX }, 
            { label: "Away (2)", value: oddsAway, set: setOddsAway }
          ].map((f) => (
            <div key={f.label} className="space-y-1.5">
              <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest pl-1">{f.label}</label>
              <input 
                type="number" step="0.01" min="1" placeholder="1.85" 
                value={f.value} 
                onChange={(e) => { f.set(e.target.value); onResetResult(); }}
                className="w-full bg-gray-900 border border-gray-700 rounded-xl px-2 py-2.5 text-center stat-value text-sm text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50 transition shadow-inner" 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
