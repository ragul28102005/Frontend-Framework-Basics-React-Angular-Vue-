import { useState, useEffect } from "react";

// ─── STYLES ───────────────────────────────────────────────────────────────────
const injectStyles = () => {
  if (document.getElementById("rcl-styles")) return;
  const style = document.createElement("style");
  style.id = "rcl-styles";
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;600;700;800&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #0d0f14; color: #e2e8f0; font-family: 'Syne', sans-serif; }
    .rcl-root { min-height: 100vh; background: #0d0f14; padding: 0 0 80px 0; }
    .rcl-hero { position: relative; padding: 60px 40px 50px; border-bottom: 1px solid #252d3d; overflow: hidden; }
    .rcl-hero-grid { position: absolute; inset: 0; background-image: linear-gradient(#252d3d 1px, transparent 1px), linear-gradient(90deg, #252d3d 1px, transparent 1px); background-size: 40px 40px; opacity: 0.35; }
    .rcl-hero-content { position: relative; max-width: 900px; }
    .rcl-badge { display: inline-flex; align-items: center; gap: 6px; background: rgba(79,142,247,0.12); border: 1px solid rgba(79,142,247,0.3); border-radius: 999px; padding: 4px 14px; font-family: 'Space Mono', monospace; font-size: 11px; color: #4f8ef7; letter-spacing: 0.06em; margin-bottom: 20px; }
    .rcl-hero h1 { font-size: clamp(32px, 5vw, 58px); font-weight: 800; line-height: 1.05; letter-spacing: -0.02em; color: #e2e8f0; }
    .rcl-hero h1 span { color: #4f8ef7; }
    .rcl-hero p { margin-top: 14px; font-size: 16px; color: #64748b; max-width: 520px; line-height: 1.6; }
    .rcl-meta { display: flex; gap: 24px; margin-top: 28px; flex-wrap: wrap; }
    .rcl-meta-item { font-family: 'Space Mono', monospace; font-size: 12px; color: #64748b; }
    .rcl-meta-item strong { color: #4f8ef7; }
    .rcl-section { padding: 50px 40px 0; max-width: 1100px; margin: 0 auto; }
    .rcl-section-label { font-family: 'Space Mono', monospace; font-size: 11px; color: #4f8ef7; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 8px; }
    .rcl-section-title { font-size: 24px; font-weight: 700; color: #e2e8f0; margin-bottom: 6px; }
    .rcl-section-desc { font-size: 14px; color: #64748b; margin-bottom: 28px; line-height: 1.6; }
    .rcl-divider { height: 1px; background: #252d3d; margin: 48px auto 0; max-width: 1020px; }
    .rcl-card { background: #1c2130; border: 1px solid #252d3d; border-radius: 12px; overflow: hidden; transition: border-color 0.2s; }
    .rcl-card:hover { border-color: rgba(79,142,247,0.35); }
    .rcl-card-header { padding: 16px 20px 12px; border-bottom: 1px solid #252d3d; display: flex; align-items: center; justify-content: space-between; }
    .rcl-card-title { font-family: 'Space Mono', monospace; font-size: 12px; color: #94a3b8; letter-spacing: 0.05em; }
    .rcl-card-tag { font-family: 'Space Mono', monospace; font-size: 10px; padding: 2px 8px; border-radius: 4px; background: rgba(79,142,247,0.12); color: #4f8ef7; border: 1px solid rgba(79,142,247,0.25); }
    .rcl-card-body { padding: 24px 20px; }
    .rcl-card-code { background: #0d0f14; border: 1px solid #252d3d; border-radius: 8px; padding: 14px 16px; margin-top: 16px; font-family: 'Space Mono', monospace; font-size: 11px; color: #94a3b8; white-space: pre; overflow-x: auto; line-height: 1.7; }
    .rcl-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .rcl-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
    @media (max-width: 700px) { .rcl-grid-2, .rcl-grid-3 { grid-template-columns: 1fr; } .rcl-hero { padding: 40px 20px 36px; } .rcl-section { padding: 40px 20px 0; } }
    .rcl-btn { display: inline-flex; align-items: center; gap: 8px; border-radius: 8px; font-family: 'Syne', sans-serif; font-weight: 600; cursor: pointer; border: none; transition: all 0.18s ease; }
    .rcl-btn:active { transform: scale(0.97); }
    .rcl-btn-sm { padding: 7px 14px; font-size: 13px; }
    .rcl-btn-md { padding: 10px 20px; font-size: 14px; }
    .rcl-btn-lg { padding: 13px 28px; font-size: 16px; }
    .rcl-btn-primary { background: #4f8ef7; color: #fff; }
    .rcl-btn-primary:hover { background: #3b7df6; }
    .rcl-btn-secondary { background: #252d3d; color: #e2e8f0; }
    .rcl-btn-ghost { background: transparent; color: #e2e8f0; border: 1px solid #252d3d; }
    .rcl-btn-ghost:hover { border-color: #4f8ef7; color: #4f8ef7; }
    .rcl-btn-danger { background: rgba(248,113,113,0.15); color: #f87171; border: 1px solid rgba(248,113,113,0.3); }
    .rcl-btn-row { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
    .demo-card { background: #161a22; border: 1px solid #252d3d; border-radius: 12px; padding: 20px; transition: transform 0.2s, box-shadow 0.2s; }
    .demo-card:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(0,0,0,0.4); }
    .demo-card-icon { width: 44px; height: 44px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 20px; margin-bottom: 14px; }
    .demo-card h3 { font-size: 16px; font-weight: 700; color: #e2e8f0; margin-bottom: 6px; }
    .demo-card p { font-size: 13px; color: #64748b; line-height: 1.55; }
    .demo-card-footer { display: flex; align-items: center; justify-content: space-between; margin-top: 16px; padding-top: 14px; border-top: 1px solid #252d3d; }
    .demo-card-stat { font-family: 'Space Mono', monospace; font-size: 11px; color: #64748b; }
    .counter-wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; padding: 10px 0; }
    .counter-display { font-family: 'Space Mono', monospace; font-size: 64px; font-weight: 700; color: #4f8ef7; line-height: 1; transition: color 0.2s; }
    .counter-display.neg { color: #f87171; }
    .counter-display.zero { color: #64748b; }
    .counter-controls { display: flex; gap: 12px; align-items: center; }
    .counter-btn { width: 44px; height: 44px; border-radius: 50%; border: 1px solid #252d3d; background: #161a22; color: #e2e8f0; font-size: 20px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.15s; }
    .counter-btn:hover { border-color: #4f8ef7; color: #4f8ef7; }
    .counter-label { font-size: 12px; font-family: 'Space Mono', monospace; color: #64748b; text-align: center; }
    .rcl-form { display: flex; flex-direction: column; gap: 16px; }
    .rcl-field label { display: block; font-size: 12px; font-weight: 600; color: #94a3b8; letter-spacing: 0.05em; text-transform: uppercase; margin-bottom: 6px; font-family: 'Space Mono', monospace; }
    .rcl-field input, .rcl-field select { width: 100%; background: #0d0f14; border: 1px solid #252d3d; border-radius: 8px; padding: 10px 14px; color: #e2e8f0; font-family: 'Syne', sans-serif; font-size: 14px; outline: none; transition: border-color 0.15s; }
    .rcl-field input:focus, .rcl-field select:focus { border-color: #4f8ef7; }
    .rcl-field input.error { border-color: #f87171; }
    .rcl-field .err-msg { font-size: 11px; color: #f87171; margin-top: 4px; font-family: 'Space Mono', monospace; }
    .rcl-field .hint { font-size: 11px; color: #64748b; margin-top: 4px; }
    .rcl-form-success { display: flex; align-items: center; gap: 10px; background: rgba(52,211,153,0.1); border: 1px solid rgba(52,211,153,0.3); border-radius: 8px; padding: 14px 16px; color: #34d399; font-size: 14px; }
    .todo-input-row { display: flex; gap: 10px; margin-bottom: 16px; }
    .todo-input { flex: 1; background: #0d0f14; border: 1px solid #252d3d; border-radius: 8px; padding: 10px 14px; color: #e2e8f0; font-family: 'Syne', sans-serif; font-size: 14px; outline: none; transition: border-color 0.15s; }
    .todo-input:focus { border-color: #4f8ef7; }
    .todo-list { display: flex; flex-direction: column; gap: 8px; }
    .todo-item { display: flex; align-items: center; gap: 12px; background: #0d0f14; border: 1px solid #252d3d; border-radius: 8px; padding: 10px 14px; }
    .todo-item.done { opacity: 0.5; }
    .todo-item.done .todo-text { text-decoration: line-through; color: #64748b; }
    .todo-check { width: 18px; height: 18px; border-radius: 50%; border: 2px solid #252d3d; background: transparent; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.15s; flex-shrink: 0; }
    .todo-check.checked { background: #4f8ef7; border-color: #4f8ef7; }
    .todo-text { flex: 1; font-size: 14px; color: #e2e8f0; }
    .todo-del { background: transparent; border: none; color: #475569; font-size: 16px; cursor: pointer; transition: color 0.15s; line-height: 1; }
    .todo-del:hover { color: #f87171; }
    .todo-empty { text-align: center; padding: 30px 0; font-family: 'Space Mono', monospace; font-size: 12px; color: #475569; }
    .profile-wrap { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 8px 0; }
    .profile-avatar { width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, #4f8ef7, #a78bfa); display: flex; align-items: center; justify-content: center; font-size: 30px; font-weight: 800; color: #fff; position: relative; }
    .profile-avatar .online-dot { position: absolute; bottom: 4px; right: 4px; width: 14px; height: 14px; border-radius: 50%; background: #34d399; border: 2px solid #1c2130; }
    .profile-name { font-size: 18px; font-weight: 700; color: #e2e8f0; }
    .profile-role { font-family: 'Space Mono', monospace; font-size: 11px; color: #4f8ef7; background: rgba(79,142,247,0.1); border: 1px solid rgba(79,142,247,0.2); padding: 2px 10px; border-radius: 999px; }
    .profile-bio { font-size: 13px; color: #64748b; text-align: center; max-width: 220px; line-height: 1.55; }
    .profile-stats { display: flex; gap: 24px; padding: 12px 0; border-top: 1px solid #252d3d; border-bottom: 1px solid #252d3d; width: 100%; justify-content: center; }
    .profile-stat .val { font-family: 'Space Mono', monospace; font-size: 18px; font-weight: 700; color: #e2e8f0; }
    .profile-stat .lbl { font-size: 11px; color: #64748b; margin-top: 2px; }
    .rcl-alert { display: flex; align-items: flex-start; gap: 12px; border-radius: 8px; padding: 14px 16px; border: 1px solid; margin-bottom: 10px; }
    .rcl-alert-icon { font-size: 18px; flex-shrink: 0; margin-top: 1px; }
    .rcl-alert-title { font-size: 13px; font-weight: 700; margin-bottom: 3px; }
    .rcl-alert-desc { font-size: 12px; line-height: 1.5; }
    .rcl-alert.info { background: rgba(79,142,247,0.08); border-color: rgba(79,142,247,0.25); color: #93c5fd; }
    .rcl-alert.success { background: rgba(52,211,153,0.08); border-color: rgba(52,211,153,0.25); color: #6ee7b7; }
    .rcl-alert.warning { background: rgba(251,191,36,0.08); border-color: rgba(251,191,36,0.25); color: #fde68a; }
    .rcl-alert.danger { background: rgba(248,113,113,0.08); border-color: rgba(248,113,113,0.25); color: #fca5a5; }
    .rcl-tabs-nav { display: flex; gap: 4px; border-bottom: 1px solid #252d3d; margin-bottom: 20px; }
    .rcl-tab-btn { padding: 8px 16px; background: transparent; border: none; border-bottom: 2px solid transparent; margin-bottom: -1px; color: #64748b; font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.15s; }
    .rcl-tab-btn:hover { color: #94a3b8; }
    .rcl-tab-btn.active { color: #4f8ef7; border-bottom-color: #4f8ef7; }
    .rcl-tab-panel { font-size: 14px; color: #94a3b8; line-height: 1.65; }
    .rcl-progress-wrap { display: flex; flex-direction: column; gap: 14px; }
    .rcl-progress-info { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
    .rcl-progress-label { font-size: 13px; font-weight: 600; color: #94a3b8; }
    .rcl-progress-pct { font-family: 'Space Mono', monospace; font-size: 11px; color: #64748b; }
    .rcl-progress-track { height: 6px; background: #161a22; border-radius: 999px; overflow: hidden; }
    .rcl-progress-fill { height: 100%; border-radius: 999px; transition: width 1s cubic-bezier(0.4,0,0.2,1); }
    .qa-list { display: flex; flex-direction: column; gap: 16px; }
    .qa-item { background: #161a22; border: 1px solid #252d3d; border-radius: 10px; overflow: hidden; }
    .qa-q { display: flex; align-items: center; justify-content: space-between; padding: 16px 20px; cursor: pointer; gap: 12px; }
    .qa-q:hover { background: rgba(255,255,255,0.02); }
    .qa-q-text { font-size: 14px; font-weight: 600; color: #e2e8f0; flex: 1; }
    .qa-chevron { color: #64748b; font-size: 12px; transition: transform 0.2s; }
    .qa-chevron.open { transform: rotate(180deg); }
    .qa-a { padding: 14px 20px 16px; font-size: 13px; color: #94a3b8; line-height: 1.7; border-top: 1px solid #252d3d; white-space: pre-line; }
    .qa-tag { font-family: 'Space Mono', monospace; font-size: 10px; padding: 2px 8px; border-radius: 4px; background: rgba(167,139,250,0.12); color: #a78bfa; border: 1px solid rgba(167,139,250,0.2); flex-shrink: 0; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
  `;
  document.head.appendChild(style);
};

// ─── BUTTON ──────────────────────────────────────────────────────────────────
function Button({ children, variant = "primary", size = "md", onClick, disabled }) {
  return (
    <button
      className={`rcl-btn rcl-btn-${variant} rcl-btn-${size}`}
      onClick={onClick}
      disabled={disabled}
      style={disabled ? { opacity: 0.4, cursor: "not-allowed" } : {}}
    >
      {children}
    </button>
  );
}

// ─── ALERT ───────────────────────────────────────────────────────────────────
function Alert({ type = "info", title, description }) {
  const icons = { info: "ℹ️", success: "✅", warning: "⚠️", danger: "🚨" };
  return (
    <div className={`rcl-alert ${type}`}>
      <span className="rcl-alert-icon">{icons[type]}</span>
      <div>
        {title && <div className="rcl-alert-title">{title}</div>}
        {description && <div className="rcl-alert-desc">{description}</div>}
      </div>
    </div>
  );
}

// ─── PROGRESS BAR ────────────────────────────────────────────────────────────
function ProgressBar({ label, value, color = "#4f8ef7" }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(value), 200);
    return () => clearTimeout(t);
  }, [value]);
  return (
    <div>
      <div className="rcl-progress-info">
        <span className="rcl-progress-label">{label}</span>
        <span className="rcl-progress-pct">{value}%</span>
      </div>
      <div className="rcl-progress-track">
        <div className="rcl-progress-fill" style={{ width: `${width}%`, background: color }} />
      </div>
    </div>
  );
}

// ─── TABS ────────────────────────────────────────────────────────────────────
function Tabs({ tabs }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="rcl-tabs-nav">
        {tabs.map((t, i) => (
          <button key={i} className={`rcl-tab-btn ${active === i ? "active" : ""}`} onClick={() => setActive(i)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="rcl-tab-panel">{tabs[active].content}</div>
    </div>
  );
}

// ─── COUNTER ─────────────────────────────────────────────────────────────────
function Counter({ initialValue = 0, step = 1 }) {
  const [count, setCount] = useState(initialValue);
  const cls = count < 0 ? "neg" : count === 0 ? "zero" : "";
  return (
    <div className="counter-wrap">
      <div className={`counter-display ${cls}`}>{count}</div>
      <div className="counter-controls">
        <button className="counter-btn" onClick={() => setCount(c => c - step)}>−</button>
        <button className="counter-btn" onClick={() => setCount(0)}>↺</button>
        <button className="counter-btn" onClick={() => setCount(c => c + step)}>+</button>
      </div>
      <div className="counter-label">step: {step} | initial: {initialValue}</div>
    </div>
  );
}

// ─── INFO CARD ───────────────────────────────────────────────────────────────
function InfoCard({ icon, title, description, stat, statLabel, accent = "#4f8ef7" }) {
  return (
    <div className="demo-card">
      <div className="demo-card-icon" style={{ background: `${accent}18` }}>{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="demo-card-footer">
        <div className="demo-card-stat">
          <strong style={{ color: accent }}>{stat}</strong> {statLabel}
        </div>
        <Button variant="ghost" size="sm">View →</Button>
      </div>
    </div>
  );
}

// ─── PROFILE CARD ────────────────────────────────────────────────────────────
function ProfileCard({ name, role, bio, followers, projects, commits }) {
  const [following, setFollowing] = useState(false);
  const initial = name.split(" ").map(w => w[0]).join("").slice(0, 2);
  return (
    <div className="profile-wrap">
      <div className="profile-avatar">
        {initial}
        <span className="online-dot" />
      </div>
      <div className="profile-name">{name}</div>
      <div className="profile-role">{role}</div>
      <div className="profile-bio">{bio}</div>
      <div className="profile-stats">
        <div className="profile-stat">
          <div className="val">{followers + (following ? 1 : 0)}</div>
          <div className="lbl">Followers</div>
        </div>
        <div className="profile-stat">
          <div className="val">{projects}</div>
          <div className="lbl">Projects</div>
        </div>
        <div className="profile-stat">
          <div className="val">{commits}</div>
          <div className="lbl">Commits</div>
        </div>
      </div>
      <Button variant={following ? "secondary" : "primary"} onClick={() => setFollowing(f => !f)}>
        {following ? "✓ Following" : "+ Follow"}
      </Button>
    </div>
  );
}

// ─── CONTACT FORM ────────────────────────────────────────────────────────────
function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", role: "intern" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.includes("@")) e.email = "Valid email required";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setSubmitted(true);
  };

  if (submitted) return (
    <div>
      <div className="rcl-form-success">✅ Welcome, {form.name} ({form.role})!</div>
      <br />
      <Button variant="ghost" size="sm" onClick={() => { setSubmitted(false); setForm({ name: "", email: "", role: "intern" }); }}>Reset</Button>
    </div>
  );

  return (
    <div className="rcl-form">
      <div className="rcl-field">
        <label>Full Name</label>
        <input type="text" className={errors.name ? "error" : ""} placeholder="Jane Doe"
          value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
        {errors.name && <div className="err-msg">⚠ {errors.name}</div>}
      </div>
      <div className="rcl-field">
        <label>Email</label>
        <input type="email" className={errors.email ? "error" : ""} placeholder="jane@company.com"
          value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
        {errors.email && <div className="err-msg">⚠ {errors.email}</div>}
        <div className="hint">We'll never share your email.</div>
      </div>
      <div className="rcl-field">
        <label>Role</label>
        <select value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}>
          <option value="intern">Intern</option>
          <option value="junior">Junior Dev</option>
          <option value="senior">Senior Dev</option>
          <option value="lead">Tech Lead</option>
        </select>
      </div>
      <Button variant="primary" onClick={handleSubmit}>Submit →</Button>
    </div>
  );
}

// ─── TODO LIST ───────────────────────────────────────────────────────────────
function TodoList() {
  const [items, setItems] = useState([
    { id: 1, text: "Read React docs", done: true },
    { id: 2, text: "Build component library", done: false },
    { id: 3, text: "Write unit tests", done: false },
  ]);
  const [input, setInput] = useState("");

  const add = () => {
    if (!input.trim()) return;
    setItems(i => [...i, { id: Date.now(), text: input.trim(), done: false }]);
    setInput("");
  };

  return (
    <div>
      <div className="todo-input-row">
        <input className="todo-input" placeholder="Add a task…" value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && add()} />
        <Button variant="primary" onClick={add}>Add</Button>
      </div>
      <div className="todo-list">
        {items.length === 0 && <div className="todo-empty">No tasks yet!</div>}
        {items.map(item => (
          <div key={item.id} className={`todo-item ${item.done ? "done" : ""}`}>
            <div className={`todo-check ${item.done ? "checked" : ""}`}
              onClick={() => setItems(i => i.map(t => t.id === item.id ? { ...t, done: !t.done } : t))}>
              {item.done && <span style={{ color: "#fff", fontSize: 10 }}>✓</span>}
            </div>
            <span className="todo-text">{item.text}</span>
            <button className="todo-del" onClick={() => setItems(i => i.filter(t => t.id !== item.id))}>×</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Q&A ACCORDION ───────────────────────────────────────────────────────────
function QAAccordion() {
  const [open, setOpen] = useState(null);
  const qas = [
    { q: "What is the Virtual DOM?", tag: "Core", a: "The Virtual DOM is a lightweight JavaScript copy of the real DOM kept in memory. When state changes, React creates a new VDOM, diffs it with the old one, and only updates the changed parts in the real DOM — this is called reconciliation." },
    { q: "Real DOM vs Virtual DOM?", tag: "Comparison", a: "Real DOM: slow to update — each change triggers reflow and repaint.\nVirtual DOM: just a JS object — mutations are free. React batches and applies the minimum real DOM changes needed." },
    { q: "Why use React?", tag: "Decision", a: "1. Component model — reusable, isolated UI pieces\n2. Declarative — describe what UI should look like, React handles the how\n3. Unidirectional data flow — predictable and easy to debug\n4. Huge ecosystem — Next.js, React Native, React Query etc." },
    { q: "Props vs State?", tag: "Fundamentals", a: "Props: read-only data passed from parent to child. Cannot be changed by the child.\nState: mutable data managed inside a component with useState. Changing state triggers a re-render." },
    { q: "What is the key prop?", tag: "Lists", a: "Keys help React identify which list items changed, were added, or removed. Always use a unique ID from your data — not the array index — to avoid rendering bugs." },
    { q: "Component lifecycle with hooks?", tag: "Lifecycle", a: "useEffect(fn, []) → runs once after mount (like componentDidMount)\nuseEffect(fn, [dep]) → runs when dep changes (like componentDidUpdate)\nuseEffect(() => () => cleanup(), []) → cleanup on unmount (like componentWillUnmount)" },
  ];
  return (
    <div className="qa-list">
      {qas.map((item, i) => (
        <div className="qa-item" key={i}>
          <div className="qa-q" onClick={() => setOpen(open === i ? null : i)}>
            <div className="qa-q-text">{item.q}</div>
            <span className="qa-tag">{item.tag}</span>
            <span className={`qa-chevron ${open === i ? "open" : ""}`}>▼</span>
          </div>
          {open === i && <div className="qa-a">{item.a}</div>}
        </div>
      ))}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  useEffect(() => { injectStyles(); }, []);

  return (
    <div className="rcl-root">

      {/* HERO */}
      <div className="rcl-hero">
        <div className="rcl-hero-grid" />
        <div className="rcl-hero-content">
          <div className="rcl-badge">⚛ Task 4 · React Component Library</div>
          <h1>Frontend <span>Framework</span> Basics</h1>
          <p>Props, State, Controlled Inputs, List Rendering — all in one library.</p>
          <div className="rcl-meta">
            <div className="rcl-meta-item">Framework: <strong>React 18</strong></div>
            <div className="rcl-meta-item">Hooks: <strong>useState · useEffect</strong></div>
            <div className="rcl-meta-item">Components: <strong>10+</strong></div>
          </div>
        </div>
      </div>

      {/* BUTTONS */}
      <div className="rcl-section">
        <div className="rcl-section-label">Component 01</div>
        <div className="rcl-section-title">Button — Props Only</div>
        <div className="rcl-section-desc">variant and size are passed as props from parent. No internal state.</div>
        <div className="rcl-card">
          <div className="rcl-card-header"><span className="rcl-card-title">Button.jsx</span><span className="rcl-card-tag">Props</span></div>
          <div className="rcl-card-body">
            <div className="rcl-btn-row">
              <Button variant="primary" size="sm">Primary SM</Button>
              <Button variant="primary" size="md">Primary MD</Button>
              <Button variant="primary" size="lg">Primary LG</Button>
            </div>
            <div className="rcl-btn-row" style={{ marginTop: 12 }}>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">⚠ Danger</Button>
              <Button variant="primary" disabled>Disabled</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="rcl-divider" />

      {/* COUNTER */}
      <div className="rcl-section">
        <div className="rcl-section-label">Component 02</div>
        <div className="rcl-section-title">Counter — useState</div>
        <div className="rcl-section-desc">Each click updates local state, triggering a re-render.</div>
        <div className="rcl-grid-2">
          <div className="rcl-card">
            <div className="rcl-card-header"><span className="rcl-card-title">step = 1</span><span className="rcl-card-tag">useState</span></div>
            <div className="rcl-card-body"><Counter initialValue={0} step={1} /></div>
          </div>
          <div className="rcl-card">
            <div className="rcl-card-header"><span className="rcl-card-title">step = 5</span><span className="rcl-card-tag">useState</span></div>
            <div className="rcl-card-body"><Counter initialValue={10} step={5} /></div>
          </div>
        </div>
      </div>

      <div className="rcl-divider" />

      {/* INFO CARDS */}
      <div className="rcl-section">
        <div className="rcl-section-label">Component 03</div>
        <div className="rcl-section-title">Info Card — Props Flow</div>
        <div className="rcl-section-desc">Same component, different data passed via props.</div>
        <div className="rcl-grid-3">
          <InfoCard icon="⚛" title="Components" accent="#4f8ef7" description="Reusable, isolated UI units that accept props." stat="10+" statLabel="built" />
          <InfoCard icon="🔄" title="State" accent="#a78bfa" description="Local mutable data via useState. Updates trigger re-renders." stat="O(1)" statLabel="updates" />
          <InfoCard icon="🌐" title="Virtual DOM" accent="#34d399" description="VDOM is diffed and only changed nodes are patched." stat="~60fps" statLabel="renders" />
        </div>
      </div>

      <div className="rcl-divider" />

      {/* PROFILE */}
      <div className="rcl-section">
        <div className="rcl-section-label">Component 04</div>
        <div className="rcl-section-title">Profile Card — Props + State</div>
        <div className="rcl-section-desc">Static data via props. Follow toggle via useState.</div>
        <div className="rcl-card" style={{ maxWidth: 360 }}>
          <div className="rcl-card-header"><span className="rcl-card-title">ProfileCard.jsx</span><span className="rcl-card-tag">Props + State</span></div>
          <div className="rcl-card-body">
            <ProfileCard name="Priya Sharma" role="React Intern" bio="Building component libraries one hook at a time." followers={142} projects={7} commits={312} />
          </div>
        </div>
      </div>

      <div className="rcl-divider" />

      {/* FORM */}
      <div className="rcl-section">
        <div className="rcl-section-label">Component 05</div>
        <div className="rcl-section-title">Controlled Form</div>
        <div className="rcl-section-desc">React owns every input's value. onChange syncs DOM → State.</div>
        <div className="rcl-card" style={{ maxWidth: 460 }}>
          <div className="rcl-card-header"><span className="rcl-card-title">ContactForm.jsx</span><span className="rcl-card-tag">Controlled inputs</span></div>
          <div className="rcl-card-body"><ContactForm /></div>
        </div>
      </div>

      <div className="rcl-divider" />

      {/* TODO */}
      <div className="rcl-section">
        <div className="rcl-section-label">Component 06</div>
        <div className="rcl-section-title">Todo List — Array State + key prop</div>
        <div className="rcl-section-desc">Add, complete, and delete tasks. Each item needs a unique key.</div>
        <div className="rcl-card">
          <div className="rcl-card-header"><span className="rcl-card-title">TodoList.jsx</span><span className="rcl-card-tag">Array state</span></div>
          <div className="rcl-card-body"><TodoList /></div>
        </div>
      </div>

      <div className="rcl-divider" />

      {/* MISC */}
      <div className="rcl-section">
        <div className="rcl-section-label">Components 07–09</div>
        <div className="rcl-section-title">Alerts · Progress · Tabs</div>
        <div className="rcl-section-desc">More reusable primitives demonstrating prop patterns.</div>
        <div className="rcl-grid-2">
          <div className="rcl-card">
            <div className="rcl-card-header"><span className="rcl-card-title">Alert variants</span><span className="rcl-card-tag">Props</span></div>
            <div className="rcl-card-body">
              <Alert type="info" title="Info" description="useState is the most common React hook." />
              <Alert type="success" title="Success" description="Component rendered without errors." />
              <Alert type="warning" title="Warning" description="Missing key prop in list render." />
              <Alert type="danger" title="Error" description="Cannot read property of undefined." />
            </div>
          </div>
          <div className="rcl-card">
            <div className="rcl-card-header"><span className="rcl-card-title">Skill Progress</span><span className="rcl-card-tag">useEffect</span></div>
            <div className="rcl-card-body">
              <div className="rcl-progress-wrap">
                <ProgressBar label="React Fundamentals" value={88} color="#4f8ef7" />
                <ProgressBar label="Component Design" value={74} color="#a78bfa" />
                <ProgressBar label="State Management" value={61} color="#34d399" />
                <ProgressBar label="Performance" value={40} color="#fbbf24" />
              </div>
            </div>
          </div>
        </div>
        <div className="rcl-card" style={{ marginTop: 20 }}>
          <div className="rcl-card-header"><span className="rcl-card-title">Tabs</span><span className="rcl-card-tag">useState</span></div>
          <div className="rcl-card-body">
            <Tabs tabs={[
              { label: "Overview", content: "React is a JavaScript library for building UIs, created at Facebook in 2013. It introduces a component-based architecture where UIs are built from small, isolated, reusable pieces." },
              { label: "Core Concepts", content: "Components are functions that return JSX. Props pass data downward. State stores local mutable data. The Virtual DOM diffs changes and patches only what changed in the real DOM." },
              { label: "Best Practices", content: "Keep components small and focused. Lift state to the closest common ancestor. Always provide key props in lists. Prefer controlled components for forms. Avoid direct DOM mutation." },
              { label: "Ecosystem", content: "React Router for navigation, React Query for data fetching, Zustand/Redux for global state, Next.js for SSR, React Native for mobile apps." },
            ]} />
          </div>
        </div>
      </div>

      <div className="rcl-divider" />

      {/* Q&A */}
      <div className="rcl-section">
        <div className="rcl-section-label">Interview Prep</div>
        <div className="rcl-section-title">Q&amp;A — Click to Reveal Answers</div>
        <div className="rcl-section-desc">Virtual DOM, Props vs State, Lifecycle hooks — common React interview questions.</div>
        <QAAccordion />
      </div>

    </div>
  );
}
