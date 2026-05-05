import { useState, useEffect, useRef } from "react";

// ─── Fonts ───────────────────────────────────────────────────────────────────
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=DM+Sans:wght@400;500;600&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --blue:   #3B5BFF;
      --purple: #7C4DFF;
      --cyan:   #2DE2E6;
      --bg:     #080D1A;
      --card:   #0F1929;
      --card2:  #131f35;
      --white:  #FFFFFF;
      --gray:   #A0AEC0;
      --red:    #FF4D6D;
      --grad: linear-gradient(135deg, var(--blue), var(--purple), var(--cyan));
      --grad2: linear-gradient(90deg, var(--blue), var(--purple), var(--cyan));
    }
    html { scroll-behavior: smooth; }
    body { background: var(--bg); color: var(--white); font-family: 'DM Sans', sans-serif; min-height: 100vh; overflow-x: hidden; }
    h1,h2,h3,h4,h5 { font-family: 'Sora', sans-serif; }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--card); }
    ::-webkit-scrollbar-thumb { background: var(--blue); border-radius: 3px; }

    /* Gradient bar */
    .grad-bar { height: 3px; background: var(--grad2); width: 100%; }

    /* Glass card */
    .glass {
      background: var(--card);
      border: 1px solid rgba(59,91,255,0.18);
      border-radius: 16px;
      position: relative;
      overflow: hidden;
    }
    .glass::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 3px;
      background: var(--grad2);
    }

    /* Buttons */
    .btn-grad {
      background: var(--grad);
      border: none;
      border-radius: 12px;
      color: #fff;
      font-family: 'Sora', sans-serif;
      font-weight: 700;
      cursor: pointer;
      transition: opacity .2s, transform .15s, box-shadow .2s;
      box-shadow: 0 0 20px rgba(59,91,255,.35);
    }
    .btn-grad:hover { opacity: .92; transform: translateY(-1px); box-shadow: 0 0 32px rgba(59,91,255,.55); }
    .btn-grad:active { transform: translateY(0); }

    .btn-ghost {
      background: transparent;
      border: 1px solid rgba(59,91,255,.4);
      border-radius: 12px;
      color: var(--blue);
      font-family: 'DM Sans', sans-serif;
      font-weight: 600;
      cursor: pointer;
      transition: background .2s, border-color .2s;
    }
    .btn-ghost:hover { background: rgba(59,91,255,.1); border-color: var(--blue); }

    /* Inputs */
    .input {
      background: rgba(255,255,255,.04);
      border: 1px solid rgba(59,91,255,.25);
      border-radius: 10px;
      color: var(--white);
      font-family: 'DM Sans', sans-serif;
      font-size: 15px;
      padding: 12px 16px;
      width: 100%;
      outline: none;
      transition: border-color .2s, box-shadow .2s;
    }
    .input:focus { border-color: var(--blue); box-shadow: 0 0 0 3px rgba(59,91,255,.15); }
    .input::placeholder { color: rgba(160,174,192,.5); }

    textarea.input { resize: vertical; min-height: 160px; }

    /* Sidebar */
    .sidebar { width: 240px; min-width: 240px; height: 100vh; position: sticky; top: 0; background: #090e1d; border-right: 1px solid rgba(59,91,255,.13); display: flex; flex-direction: column; }
    .sidebar-link { display: flex; align-items: center; gap: 12px; padding: 12px 20px; border-radius: 10px; cursor: pointer; color: var(--gray); font-weight: 500; transition: background .18s, color .18s; margin: 2px 10px; }
    .sidebar-link:hover { background: rgba(59,91,255,.1); color: var(--white); }
    .sidebar-link.active { background: rgba(59,91,255,.18); color: var(--blue); font-weight: 600; }
    .sidebar-link .icon { font-size: 18px; width: 22px; text-align: center; }

    /* Mode pill */
    .mode-pill { display: inline-flex; align-items: center; gap: 5px; padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 600; }

    /* Fade in */
    @keyframes fadeUp { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
    .fade-up { animation: fadeUp .45s ease both; }
    @keyframes pulse { 0%,100% { opacity:.6; } 50% { opacity:1; } }
    .pulse { animation: pulse 1.5s infinite; }

    /* Tab */
    .tab { padding: 8px 18px; border-radius: 8px; cursor: pointer; font-weight: 600; font-size: 14px; border: none; background: transparent; color: var(--gray); transition: background .2s, color .2s; font-family: 'DM Sans', sans-serif; }
    .tab.active { background: rgba(59,91,255,.18); color: var(--blue); }

    /* Stat card */
    .stat-card { background: var(--card); border: 1px solid rgba(59,91,255,.15); border-radius: 14px; padding: 20px 24px; position: relative; overflow: hidden; }
    .stat-card::before { content:''; position:absolute; top:0;left:0;right:0;height:3px;background:var(--grad2); }

    /* Mode card */
    .mode-card { border: 2px solid transparent; border-radius: 14px; padding: 20px; cursor: pointer; background: var(--card); transition: border-color .2s, box-shadow .2s, transform .15s; position: relative; overflow: hidden; }
    .mode-card::before { content:''; position:absolute; top:0;left:0;right:0;height:3px;background:var(--grad2); }
    .mode-card:hover { border-color: rgba(59,91,255,.5); transform: translateY(-2px); }
    .mode-card.selected { border-color: var(--blue); box-shadow: 0 0 20px rgba(59,91,255,.25); }

    /* Spinner */
    @keyframes spin { to { transform: rotate(360deg); } }
    .spinner { width: 28px; height: 28px; border: 3px solid rgba(59,91,255,.2); border-top-color: var(--blue); border-radius: 50%; animation: spin .7s linear infinite; }

    /* Glow orbs */
    .orb { position: fixed; border-radius: 50%; filter: blur(80px); pointer-events: none; z-index: 0; opacity: .12; }
  `}</style>
);

// ─── Logo ─────────────────────────────────────────────────────────────────────
const Logo = ({ size = 32, showText = true }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="19" stroke="url(#lg)" strokeWidth="1.5" opacity=".5" />
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3B5BFF" /><stop offset=".5" stopColor="#7C4DFF" /><stop offset="1" stopColor="#2DE2E6" />
        </linearGradient>
      </defs>
      <path d="M12 28L20 12L28 28" stroke="url(#lg)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="30" cy="11" r="3" fill="#2DE2E6" />
    </svg>
    {showText && (
      <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: size * 0.65, background: "linear-gradient(135deg,#3B5BFF,#7C4DFF,#2DE2E6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
        nuuve
      </span>
    )}
  </div>
);

// ─── Data ─────────────────────────────────────────────────────────────────────
const MODES = [
  { id: "music", icon: "🎵", label: "Music Mode", desc: "Turn notes into a memorable song or jingle", color: "#3B5BFF" },
  { id: "acronym", icon: "🧩", label: "Acronym Mode", desc: "Build a powerful acronym from key concepts", color: "#7C4DFF" },
  { id: "exam", icon: "❓", label: "Exam Mode", desc: "Generate likely exam questions with answers", color: "#2DE2E6" },
  { id: "visual", icon: "👁️", label: "Visual Mode", desc: "Create a structured mind-map style summary", color: "#FF4D6D" },
];

const MODE_COLORS = { music: "#3B5BFF", acronym: "#7C4DFF", exam: "#2DE2E6", visual: "#FF4D6D" };
const MODE_BG = { music: "rgba(59,91,255,.12)", acronym: "rgba(124,77,255,.12)", exam: "rgba(45,226,230,.12)", visual: "rgba(255,77,109,.12)" };

// ─── AI Call ──────────────────────────────────────────────────────────────────
async function callNuuveAI(content, modes) {
  const modeInstructions = {
    music: `MUSIC MODE: Transform the content into a memorable educational song/jingle with verse-chorus-verse structure. Use the core facts as lyrics. Format it clearly with [Verse 1], [Chorus], [Verse 2] labels. Make it catchy and rhythmic.`,
    acronym: `ACRONYM MODE: Extract 4–7 key concepts and create a memorable acronym. Show each letter clearly: LETTER = Word (explanation). Then give a usage tip.`,
    exam: `EXAM MODE: Generate exactly 5 exam questions (mix of MCQ, short answer, application). Number them 1–5. For each, provide the question then "Answer:" on a new line. Be specific to the content.`,
    visual: `VISUAL MODE: Create a structured mind-map style breakdown. Show: Main Concept at top, then 3–5 sub-topics each with 2–3 bullet points. Use arrows (→) and indentation to show hierarchy. End with a "Key Relationships" section.`,
  };

  const selectedInstructions = modes.map(m => modeInstructions[m]).join("\n\n---\n\n");

  const prompt = `You are Nuuve, an AI learning assistant. Transform the following academic content into personalized learning formats.

Content to transform:
"""
${content}
"""

Generate output for these modes. Use the exact mode headers shown:

${selectedInstructions}

Be educational, accurate, and engaging. Format each section clearly.`;

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  const data = await response.json();
  const text = data.content?.map(b => b.text || "").join("\n") || "";
  return text;
}

function parseResults(text, modes) {
  const results = {};
  const headers = { music: "MUSIC MODE", acronym: "ACRONYM MODE", exam: "EXAM MODE", visual: "VISUAL MODE" };
  for (let i = 0; i < modes.length; i++) {
    const mode = modes[i];
    const header = headers[mode];
    const nextMode = modes[i + 1];
    const nextHeader = nextMode ? headers[nextMode] : null;
    const start = text.indexOf(header);
    if (start === -1) { results[mode] = text; continue; }
    const end = nextHeader ? text.indexOf(nextHeader, start + header.length) : text.length;
    results[mode] = text.slice(start + header.length, end === -1 ? undefined : end).replace(/^[:\s\-]+/, "").trim();
  }
  return results;
}

// ─── App State (simple in-memory) ─────────────────────────────────────────────
let globalSessions = [];
let globalUser = null;

// ─── Pages ────────────────────────────────────────────────────────────────────

function Landing({ onNavigate }) {
  return (
    <div style={{ minHeight: "100vh", overflowX: "hidden" }}>
      {/* Orbs */}
      <div className="orb" style={{ width: 600, height: 600, top: -100, left: -200, background: "#3B5BFF" }} />
      <div className="orb" style={{ width: 400, height: 400, top: 200, right: -100, background: "#7C4DFF" }} />

      {/* Nav */}
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 60px", position: "relative", zIndex: 10 }}>
        <Logo size={36} />
        <div style={{ display: "flex", gap: 12 }}>
          <button className="btn-ghost" style={{ padding: "10px 24px" }} onClick={() => onNavigate("login")}>Log In</button>
          <button className="btn-grad" style={{ padding: "10px 24px", fontSize: 14 }} onClick={() => onNavigate("signup")}>Sign Up Free</button>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ textAlign: "center", padding: "80px 40px 60px", position: "relative", zIndex: 5 }}>
        <div className="fade-up" style={{ animationDelay: "0s" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(59,91,255,.12)", border: "1px solid rgba(59,91,255,.3)", borderRadius: 20, padding: "6px 16px", marginBottom: 24, fontSize: 13, color: "#7C9FFF" }}>
            <span>✨</span> AI-powered personalized learning
          </div>
        </div>
        <div className="fade-up" style={{ animationDelay: ".1s" }}>
          <Logo size={64} showText={false} />
        </div>
        <div className="fade-up" style={{ animationDelay: ".15s" }}>
          <h1 style={{ fontSize: "clamp(52px,8vw,96px)", fontWeight: 800, lineHeight: 1.05, margin: "16px 0 8px", background: "linear-gradient(135deg,#fff 30%,#7C9FFF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>nuuve</h1>
        </div>
        <div className="fade-up" style={{ animationDelay: ".2s" }}>
          <p style={{ fontSize: "clamp(20px,3vw,28px)", color: "var(--gray)", marginBottom: 16, fontFamily: "Sora, sans-serif", fontWeight: 600 }}>Learn Your Way</p>
          <p style={{ fontSize: 17, color: "rgba(160,174,192,.7)", maxWidth: 520, margin: "0 auto 40px" }}>A personalized learning transformation system that turns any content into music, acronyms, exam prep, or visual summaries.</p>
        </div>
        <div className="fade-up" style={{ animationDelay: ".3s", display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-grad" style={{ padding: "16px 40px", fontSize: 16 }} onClick={() => onNavigate("signup")}>Start Learning Free →</button>
          <button className="btn-ghost" style={{ padding: "16px 32px", fontSize: 15 }} onClick={() => onNavigate("login")}>Sign In</button>
        </div>
      </div>

      {/* Modes */}
      <div style={{ padding: "40px 60px 80px", position: "relative", zIndex: 5 }}>
        <h2 style={{ textAlign: "center", fontSize: 32, marginBottom: 8 }}>Four ways to learn anything</h2>
        <p style={{ textAlign: "center", color: "var(--gray)", marginBottom: 48 }}>Nuuve adapts your content to match how your brain works best.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 20, maxWidth: 960, margin: "0 auto" }}>
          {MODES.map((m, i) => (
            <div key={m.id} className="glass fade-up" style={{ padding: 28, animationDelay: `${.1 * i}s` }}>
              <div style={{ fontSize: 36, marginBottom: 14 }}>{m.icon}</div>
              <h3 style={{ fontFamily: "Sora", fontWeight: 700, marginBottom: 8 }}>{m.label}</h3>
              <p style={{ color: "var(--gray)", fontSize: 14, lineHeight: 1.6 }}>{m.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div style={{ padding: "40px 60px 80px", background: "rgba(59,91,255,.03)" }}>
        <h2 style={{ textAlign: "center", fontSize: 32, marginBottom: 48 }}>How it works</h2>
        <div style={{ display: "flex", gap: 32, justifyContent: "center", maxWidth: 800, margin: "0 auto", flexWrap: "wrap" }}>
          {[["📋", "1. Input", "Paste your notes, a textbook excerpt, or any concept you want to master."],
            ["⚡", "2. Transform", "Nuuve AI processes your content through our intelligent learning engine."],
            ["🎯", "3. Output", "Get your content back in the format that helps you learn and remember best."]].map(([icon, title, desc]) => (
            <div key={title} style={{ textAlign: "center", flex: "1 1 200px", maxWidth: 240 }}>
              <div style={{ fontSize: 42, marginBottom: 12 }}>{icon}</div>
              <h3 style={{ fontFamily: "Sora", marginBottom: 8 }}>{title}</h3>
              <p style={{ color: "var(--gray)", fontSize: 14, lineHeight: 1.6 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="grad-bar" />
      <footer style={{ padding: "32px 60px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <Logo size={28} />
        <p style={{ color: "var(--gray)", fontSize: 13 }}>© 2025 Nuuve · Learn Your Way</p>
      </footer>
    </div>
  );
}

function AuthPage({ mode, onNavigate, onAuth }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const isLogin = mode === "login";

  function handleSubmit() {
    if (!email || !password || (!isLogin && !name)) { setErr("Please fill all fields."); return; }
    if (password.length < 6) { setErr("Password must be at least 6 characters."); return; }
    const user = { name: isLogin ? (email.split("@")[0]) : name, email };
    onAuth(user);
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div className="orb" style={{ width: 500, height: 500, top: -100, left: -200, background: "#3B5BFF" }} />
      <div style={{ width: "100%", maxWidth: 440, position: "relative", zIndex: 5 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <Logo size={40} />
        </div>
        <div className="glass fade-up" style={{ padding: "40px 36px" }}>
          <h2 style={{ marginBottom: 6, fontSize: 24 }}>{isLogin ? "Welcome back" : "Create your account"}</h2>
          <p style={{ color: "var(--gray)", marginBottom: 28, fontSize: 14 }}>{isLogin ? "Log in to continue learning" : "Start your learning journey today"}</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {!isLogin && <input className="input" placeholder="Your name" value={name} onChange={e => setName(e.target.value)} />}
            <input className="input" type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} />
            <input className="input" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSubmit()} />
            {err && <p style={{ color: "var(--red)", fontSize: 13 }}>{err}</p>}
            <button className="btn-grad" style={{ padding: "14px", fontSize: 15, marginTop: 4 }} onClick={handleSubmit}>
              {isLogin ? "Log In →" : "Create Account →"}
            </button>
          </div>
          <p style={{ textAlign: "center", marginTop: 20, fontSize: 14, color: "var(--gray)" }}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <span style={{ color: "var(--blue)", cursor: "pointer", fontWeight: 600 }} onClick={() => onNavigate(isLogin ? "signup" : "login")}>
              {isLogin ? "Sign up" : "Log in"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Sidebar({ page, onNavigate, user }) {
  const links = [
    { id: "dashboard", icon: "🏠", label: "Dashboard" },
    { id: "session", icon: "✨", label: "New Session" },
    { id: "history", icon: "📚", label: "History" },
    { id: "settings", icon: "⚙️", label: "Settings" },
  ];
  return (
    <div className="sidebar">
      <div style={{ padding: "24px 20px 16px" }}>
        <Logo size={32} />
      </div>
      <div className="grad-bar" style={{ margin: "0 16px", borderRadius: 2 }} />
      <nav style={{ flex: 1, padding: "16px 0", display: "flex", flexDirection: "column", gap: 4 }}>
        {links.map(l => (
          <div key={l.id} className={`sidebar-link${page === l.id ? " active" : ""}`} onClick={() => onNavigate(l.id)}>
            <span className="icon">{l.icon}</span>
            <span>{l.label}</span>
          </div>
        ))}
      </nav>
      <div style={{ padding: "16px 20px", borderTop: "1px solid rgba(59,91,255,.1)", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#3B5BFF,#7C4DFF)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 700, fontSize: 14 }}>
          {user?.name?.[0]?.toUpperCase() || "U"}
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600 }}>{user?.name || "User"}</div>
          <div style={{ fontSize: 11, color: "var(--gray)" }}>{user?.email || ""}</div>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ onNavigate, sessions, user }) {
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const weekSessions = sessions.filter(s => (Date.now() - s.date) < 7 * 86400000);
  const allModes = sessions.flatMap(s => s.modes);
  const uniqueModes = new Set(allModes).size;

  return (
    <div className="fade-up" style={{ padding: "40px 40px", maxWidth: 900 }}>
      <h1 style={{ fontSize: 28, marginBottom: 4 }}>{greeting}, {user?.name?.split(" ")[0] || "Learner"} 👋</h1>
      <p style={{ color: "var(--gray)", marginBottom: 36 }}>Ready to transform your learning today?</p>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 36 }}>
        {[
          { label: "Sessions this week", value: weekSessions.length, icon: "📊" },
          { label: "Modes used", value: uniqueModes, icon: "🎯" },
          { label: "Learning streak", value: `${sessions.length > 0 ? sessions.length : 0} day${sessions.length !== 1 ? "s" : ""}`, icon: "🔥" },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontSize: 32, fontFamily: "Sora", fontWeight: 800, marginBottom: 4 }}>{s.value}</div>
            <div style={{ fontSize: 13, color: "var(--gray)" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <button className="btn-grad" style={{ padding: "16px 36px", fontSize: 15, marginBottom: 40 }} onClick={() => onNavigate("session")}>
        ✨ Start New Session
      </button>

      {/* Recent */}
      <h2 style={{ fontSize: 20, marginBottom: 16 }}>Recent Sessions</h2>
      {sessions.length === 0 ? (
        <div className="glass" style={{ padding: "40px", textAlign: "center", color: "var(--gray)" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>📖</div>
          <p>No sessions yet. Start your first learning session!</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[...sessions].reverse().slice(0, 5).map(s => (
            <div key={s.id} className="glass" style={{ padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <div>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>{s.topic || "Untitled Session"}</div>
                <div style={{ fontSize: 12, color: "var(--gray)" }}>{new Date(s.date).toLocaleDateString()}</div>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {s.modes.map(m => (
                  <span key={m} className="mode-pill" style={{ background: MODE_BG[m], color: MODE_COLORS[m] }}>
                    {MODES.find(x => x.id === m)?.icon} {m}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SessionPage({ onSave }) {
  const [step, setStep] = useState(1);
  const [content, setContent] = useState("");
  const [topic, setTopic] = useState("");
  const [selectedModes, setSelectedModes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [activeTab, setActiveTab] = useState("");
  const [err, setErr] = useState("");
  const [saved, setSaved] = useState(false);

  function toggleMode(id) {
    setSelectedModes(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }

  async function generate() {
    if (selectedModes.length === 0) { setErr("Select at least one mode."); return; }
    setErr(""); setLoading(true);
    try {
      const raw = await callNuuveAI(content, selectedModes);
      const parsed = parseResults(raw, selectedModes);
      setResults(parsed);
      setActiveTab(selectedModes[0]);
      setStep(3);
    } catch (e) {
      setErr("API error. Please check your connection and try again.");
    }
    setLoading(false);
  }

  function saveSession() {
    const session = { id: Date.now(), topic: topic || "Untitled", date: Date.now(), modes: selectedModes, results };
    onSave(session);
    setSaved(true);
  }

  function reset() { setStep(1); setContent(""); setTopic(""); setSelectedModes([]); setResults(null); setActiveTab(""); setSaved(false); }

  return (
    <div className="fade-up" style={{ padding: "40px", maxWidth: 820 }}>
      {/* Steps indicator */}
      <div style={{ display: "flex", gap: 8, marginBottom: 36, alignItems: "center" }}>
        {["Input", "Modes", "Results"].map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: step > i + 1 ? "linear-gradient(135deg,#3B5BFF,#7C4DFF)" : step === i + 1 ? "rgba(59,91,255,.3)" : "rgba(255,255,255,.08)", border: step === i + 1 ? "2px solid #3B5BFF" : "none", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: step >= i + 1 ? "#fff" : "var(--gray)" }}>
              {step > i + 1 ? "✓" : i + 1}
            </div>
            <span style={{ fontSize: 13, color: step === i + 1 ? "var(--white)" : "var(--gray)", fontWeight: step === i + 1 ? 600 : 400 }}>{s}</span>
            {i < 2 && <div style={{ width: 32, height: 1, background: "rgba(59,91,255,.2)" }} />}
          </div>
        ))}
      </div>

      {/* Step 1 */}
      {step === 1 && (
        <div>
          <h2 style={{ fontSize: 24, marginBottom: 6 }}>✨ New Learning Session</h2>
          <p style={{ color: "var(--gray)", marginBottom: 28 }}>Paste your study content below to get started.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <input className="input" placeholder="Session topic (e.g. Ohm's Law, French Revolution...)" value={topic} onChange={e => setTopic(e.target.value)} />
            <textarea className="input" placeholder="Paste your notes, textbook excerpt, or any concept you want to learn..." value={content} onChange={e => setContent(e.target.value)} style={{ minHeight: 220 }} />
            <button className="btn-grad" style={{ padding: "14px", fontSize: 15, alignSelf: "flex-start", paddingRight: 32, paddingLeft: 32 }} disabled={!content.trim()} onClick={() => content.trim() && setStep(2)}>
              Continue →
            </button>
          </div>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div>
          <h2 style={{ fontSize: 24, marginBottom: 6 }}>🎯 Choose Learning Modes</h2>
          <p style={{ color: "var(--gray)", marginBottom: 28 }}>Select one or more ways to transform your content.</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
            {MODES.map(m => (
              <div key={m.id} className={`mode-card${selectedModes.includes(m.id) ? " selected" : ""}`} onClick={() => toggleMode(m.id)}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontSize: 32 }}>{m.icon}</span>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${selectedModes.includes(m.id) ? m.color : "rgba(160,174,192,.3)"}`, background: selectedModes.includes(m.id) ? m.color : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11 }}>
                    {selectedModes.includes(m.id) && "✓"}
                  </div>
                </div>
                <h3 style={{ fontFamily: "Sora", fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{m.label}</h3>
                <p style={{ color: "var(--gray)", fontSize: 13 }}>{m.desc}</p>
              </div>
            ))}
          </div>
          {err && <p style={{ color: "var(--red)", fontSize: 13, marginBottom: 12 }}>{err}</p>}
          <div style={{ display: "flex", gap: 12 }}>
            <button className="btn-ghost" style={{ padding: "12px 24px" }} onClick={() => setStep(1)}>← Back</button>
            <button className="btn-grad" style={{ padding: "12px 32px", fontSize: 15 }} onClick={generate} disabled={loading}>
              {loading ? <span style={{ display: "flex", alignItems: "center", gap: 10 }}><span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> Generating...</span> : "Generate ✨"}
            </button>
          </div>
        </div>
      )}

      {/* Step 3 */}
      {step === 3 && results && (
        <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
            <div>
              <h2 style={{ fontSize: 24, marginBottom: 4 }}>🎉 Your Learning Content</h2>
              <p style={{ color: "var(--gray)", fontSize: 14 }}>{topic || "Session"}</p>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn-ghost" style={{ padding: "10px 18px", fontSize: 13 }} onClick={reset}>New Session</button>
              <button className="btn-grad" style={{ padding: "10px 18px", fontSize: 13 }} onClick={saveSession} disabled={saved}>
                {saved ? "✓ Saved" : "💾 Save Session"}
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 4, marginBottom: 20, background: "rgba(255,255,255,.04)", borderRadius: 10, padding: 4, flexWrap: "wrap" }}>
            {selectedModes.map(m => {
              const mode = MODES.find(x => x.id === m);
              return (
                <button key={m} className={`tab${activeTab === m ? " active" : ""}`} onClick={() => setActiveTab(m)}>
                  {mode?.icon} {mode?.label}
                </button>
              );
            })}
          </div>

          {/* Result content */}
          {activeTab && results[activeTab] && (
            <div className="glass" style={{ padding: 28 }}>
              <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.8, fontSize: 15, color: "rgba(255,255,255,.9)", fontFamily: activeTab === "music" ? "Sora, sans-serif" : "DM Sans, sans-serif" }}>
                {results[activeTab]}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function HistoryPage({ sessions }) {
  const [search, setSearch] = useState("");
  const [filterMode, setFilterMode] = useState("all");
  const filtered = sessions.filter(s => {
    const matchSearch = s.topic.toLowerCase().includes(search.toLowerCase());
    const matchMode = filterMode === "all" || s.modes.includes(filterMode);
    return matchSearch && matchMode;
  }).reverse();

  return (
    <div className="fade-up" style={{ padding: "40px", maxWidth: 820 }}>
      <h1 style={{ fontSize: 28, marginBottom: 6 }}>📚 Session History</h1>
      <p style={{ color: "var(--gray)", marginBottom: 28 }}>All your past learning sessions in one place.</p>

      <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
        <input className="input" placeholder="Search sessions..." value={search} onChange={e => setSearch(e.target.value)} style={{ flex: 1, minWidth: 200 }} />
        <select className="input" value={filterMode} onChange={e => setFilterMode(e.target.value)} style={{ flex: "0 0 auto", width: "auto", minWidth: 140 }}>
          <option value="all">All modes</option>
          {MODES.map(m => <option key={m.id} value={m.id}>{m.label}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="glass" style={{ padding: 48, textAlign: "center", color: "var(--gray)" }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
          <p>{sessions.length === 0 ? "No sessions yet. Start learning!" : "No sessions match your search."}</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.map(s => (
            <div key={s.id} className="glass" style={{ padding: "18px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
              <div>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>{s.topic || "Untitled"}</div>
                <div style={{ fontSize: 12, color: "var(--gray)" }}>{new Date(s.date).toLocaleString()}</div>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                {s.modes.map(m => (
                  <span key={m} className="mode-pill" style={{ background: MODE_BG[m], color: MODE_COLORS[m] }}>
                    {MODES.find(x => x.id === m)?.icon} {m}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SettingsPage({ user, onUpdate }) {
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [saved, setSaved] = useState(false);
  const [defModes, setDefModes] = useState(["music", "exam"]);

  function save() { onUpdate({ ...user, name, email }); setSaved(true); setTimeout(() => setSaved(false), 2000); }
  function toggleDefault(id) { setDefModes(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]); }

  return (
    <div className="fade-up" style={{ padding: "40px", maxWidth: 640 }}>
      <h1 style={{ fontSize: 28, marginBottom: 6 }}>⚙️ Settings</h1>
      <p style={{ color: "var(--gray)", marginBottom: 36 }}>Manage your profile and preferences.</p>

      <div className="glass" style={{ padding: 28, marginBottom: 20 }}>
        <h3 style={{ fontSize: 16, marginBottom: 20 }}>Profile</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div><label style={{ fontSize: 13, color: "var(--gray)", marginBottom: 6, display: "block" }}>Display Name</label><input className="input" value={name} onChange={e => setName(e.target.value)} /></div>
          <div><label style={{ fontSize: 13, color: "var(--gray)", marginBottom: 6, display: "block" }}>Email</label><input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} /></div>
        </div>
      </div>

      <div className="glass" style={{ padding: 28, marginBottom: 20 }}>
        <h3 style={{ fontSize: 16, marginBottom: 8 }}>Default Learning Modes</h3>
        <p style={{ color: "var(--gray)", fontSize: 13, marginBottom: 16 }}>Pre-select modes for new sessions.</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {MODES.map(m => (
            <div key={m.id} onClick={() => toggleDefault(m.id)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", borderRadius: 10, background: defModes.includes(m.id) ? MODE_BG[m.id] : "rgba(255,255,255,.03)", border: `1px solid ${defModes.includes(m.id) ? MODE_COLORS[m.id] + "50" : "rgba(255,255,255,.06)"}`, cursor: "pointer" }}>
              <span>{m.icon}</span>
              <span style={{ fontSize: 14, fontWeight: 500 }}>{m.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="glass" style={{ padding: 28, marginBottom: 28 }}>
        <h3 style={{ fontSize: 16, marginBottom: 8 }}>Subscription</h3>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontFamily: "Sora", fontWeight: 700, fontSize: 18, marginBottom: 4 }}>Free Plan</div>
            <div style={{ color: "var(--gray)", fontSize: 13 }}>Unlimited sessions · All 4 modes · History</div>
          </div>
          <span style={{ background: "rgba(45,226,230,.12)", color: "#2DE2E6", padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>Active</span>
        </div>
      </div>

      <button className="btn-grad" style={{ padding: "14px 32px", fontSize: 15 }} onClick={save}>
        {saved ? "✓ Saved!" : "Save Changes"}
      </button>
    </div>
  );
}

// ─── App Shell ────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("landing");
  const [user, setUser] = useState(null);
  const [sessions, setSessions] = useState([]);

  function handleAuth(u) { setUser(u); setPage("dashboard"); }
  function handleSave(s) { setSessions(prev => [...prev, s]); }
  function handleUpdateUser(u) { setUser(u); }
  function navigate(p) { setPage(p); }

  const isApp = ["dashboard", "session", "history", "settings"].includes(page);

  return (
    <>
      <FontLoader />
      {!isApp ? (
        <>
          {page === "landing" && <Landing onNavigate={navigate} />}
          {page === "login" && <AuthPage mode="login" onNavigate={navigate} onAuth={handleAuth} />}
          {page === "signup" && <AuthPage mode="signup" onNavigate={navigate} onAuth={handleAuth} />}
        </>
      ) : (
        <div style={{ display: "flex", minHeight: "100vh" }}>
          <Sidebar page={page} onNavigate={navigate} user={user} />
          <main style={{ flex: 1, overflowY: "auto", position: "relative" }}>
            <div className="grad-bar" />
            {page === "dashboard" && <Dashboard onNavigate={navigate} sessions={sessions} user={user} />}
            {page === "session" && <SessionPage onSave={handleSave} />}
            {page === "history" && <HistoryPage sessions={sessions} />}
            {page === "settings" && <SettingsPage user={user} onUpdate={handleUpdateUser} />}
            <div className="grad-bar" style={{ position: "fixed", bottom: 0, left: 240, right: 0 }} />
          </main>
        </div>
      )}
    </>
  );
}
