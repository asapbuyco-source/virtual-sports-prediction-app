import { FormEntry } from "../engine/predictor";

export function ProbBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <div className="flex justify-between text-xs text-gray-400 font-medium">
        <span>{label}</span>
        <span className="stat-value animate-count-up" style={{ color }}>{value}%</span>
      </div>
      <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden shadow-inner">
        <div
          className="h-2 rounded-full progress-bar-glow"
          style={{ 
            width: `${value}%`, 
            background: color,
            transition: "width 1s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
          }}
        />
      </div>
    </div>
  );
}

export function Tag({ text, variant }: { text: string; variant: "SAFE" | "VALUE" | "RISKY" | "INFO" }) {
  const styles = {
    SAFE: "bg-green-500/10 text-green-400 border-green-500/20",
    VALUE: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    RISKY: "bg-red-500/10 text-red-400 border-red-500/20",
    INFO: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  };
  return (
    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${styles[variant]} shadow-sm`}>
      {text}
    </span>
  );
}

export function CircularProgress({ value, label, color }: { value: number; label: string; color: string }) {
  const r = 36;
  const circ = 2 * Math.PI * r;
  const dash = (value / 100) * circ;
  return (
    <div className="flex flex-col items-center gap-2 animate-fade-in-up">
      <div className="relative">
        <svg width="88" height="88" viewBox="0 0 88 88" className="drop-shadow-lg">
          <circle cx="44" cy="44" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
          <circle 
            cx="44" cy="44" r={r} 
            fill="none" 
            stroke={color} 
            strokeWidth="6" 
            strokeDasharray={`${dash} ${circ}`} 
            strokeLinecap="round"
            transform="rotate(-90 44 44)" 
            style={{ 
              transition: "stroke-dasharray 1.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
              filter: `drop-shadow(0 0 4px ${color}40)`
            }} 
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="stat-value text-white text-sm animate-count-up">{value}%</span>
        </div>
      </div>
      <span className="text-[11px] text-gray-400 font-medium text-center uppercase tracking-wider">{label}</span>
    </div>
  );
}

export function FormBuilder({ label, form, setForm }: { label: string; form: FormEntry[]; setForm: (f: FormEntry[]) => void }) {
  const addEntry = (result: "W" | "D" | "L") => {
    if (form.length >= 5) return;
    const goals = result === "W" ? 2 : result === "D" ? 1 : 0;
    const conceded = result === "W" ? 0 : result === "D" ? 1 : 2;
    setForm([...form, { result, goals, conceded }]);
  };
  const removeEntry = (i: number) => setForm(form.filter((_, idx) => idx !== i));
  const updateGoals = (i: number, field: "goals" | "conceded", v: number) => {
    const updated = [...form];
    updated[i] = { ...updated[i], [field]: v };
    setForm(updated);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">{label} Form</p>
        {form.length > 0 && (
          <button onClick={() => setForm([])} className="text-[10px] text-gray-500 hover:text-red-400 uppercase tracking-wider transition">
            Clear All
          </button>
        )}
      </div>
      <div className="flex gap-2">
        {["W", "D", "L"].map((r) => (
          <button
            key={r}
            onClick={() => addEntry(r as "W" | "D" | "L")}
            disabled={form.length >= 5}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition shadow-sm ${
              r === "W" ? "bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/30" : 
              r === "D" ? "bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30 border border-yellow-500/30" : 
              "bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30"
            } disabled:opacity-30 disabled:cursor-not-allowed`}
          >
            +{r}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 pt-1">
        {form.map((f, i) => (
          <div key={i} className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs border shadow-sm animate-fade-in-up ${
            f.result === "W" ? "border-green-500/30 bg-green-900/20" : 
            f.result === "D" ? "border-yellow-500/30 bg-yellow-900/20" : 
            "border-red-500/30 bg-red-900/20"
          }`} style={{ animationDelay: `${i * 0.05}s` }}>
            <span className={`font-bold ${f.result === "W" ? "text-green-400" : f.result === "D" ? "text-yellow-400" : "text-red-400"}`}>{f.result}</span>
            <div className="flex items-center bg-gray-950/50 rounded px-1 border border-gray-800">
              <input type="number" min={0} max={9} value={f.goals} onChange={(e) => updateGoals(i, "goals", parseInt(e.target.value) || 0)}
                className="w-5 bg-transparent text-white text-center outline-none stat-value text-[11px]" />
              <span className="text-gray-500 text-[10px]">-</span>
              <input type="number" min={0} max={9} value={f.conceded} onChange={(e) => updateGoals(i, "conceded", parseInt(e.target.value) || 0)}
                className="w-5 bg-transparent text-white text-center outline-none stat-value text-[11px]" />
            </div>
            <button onClick={() => removeEntry(i)} className="text-gray-500 hover:text-red-400 ml-0.5 text-lg leading-none">&times;</button>
          </div>
        ))}
        {form.length === 0 && (
          <div className="w-full text-center py-2 text-[10px] text-gray-500 border border-dashed border-gray-700 rounded-lg">
            No form added. Model will use base SV.
          </div>
        )}
      </div>
    </div>
  );
}
