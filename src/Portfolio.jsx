import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView, useSpring } from "framer-motion";

// ── PALETTE ─────────────────────────────────────────────────────────────────
const C = {
  bg: "#030508",
  bg2: "#060a10",
  accent: "#38bdf8",   // sky blue — AI/data feel
  accent2: "#818cf8",  // indigo
  accent3: "#34d399",  // emerald — growth
  warn: "#f472b6",     // pink
  text: "#e2e8f0",
  muted: "#475569",
  card: "rgba(14,22,38,0.85)",
};

// ── DATA ─────────────────────────────────────────────────────────────────────
const NAV = ["Home", "About", "Experience", "Projects", "Skills", "Publications", "Profiles", "Contact"];

const SKILLS_LANG = ["Python", "Java", "Dart", "SQL", "HTML/CSS"];
const SKILLS_FW = ["Django", "Flutter", "Streamlit", "Apache Cordova", "REST APIs"];
const SKILLS_CLOUD = ["AWS EC2", "AWS Lambda", "S3", "CloudWatch", "EventBridge", "SNS/SES"];
const SKILLS_ML = ["scikit-learn", "TensorFlow", "PyTorch", "spaCy", "Hugging Face", "OpenCV"];
const SKILLS_TOOLS = ["Git/GitHub", "VS Code", "Power BI", "Grafana"];

const SKILL_BARS = [
  { name: "Python / Django", pct: 90, color: C.accent },
  { name: "Machine Learning", pct: 85, color: C.accent2 },
  { name: "AWS Cloud", pct: 80, color: C.accent3 },
  { name: "Flutter / Dart", pct: 75, color: C.warn },
  { name: "SQL / Databases", pct: 82, color: C.accent },
  { name: "NLP / spaCy / HF", pct: 78, color: C.accent2 },
  { name: "Power BI / Data Viz", pct: 80, color: C.accent3 },
  { name: "Streamlit", pct: 85, color: C.warn },
];

const EXPERIENCE = [
  {
    role: "Programmer Analyst Trainee",
    company: "Cognizant",
    period: "Mar 2025 – Jul 2025",
    location: "Chennai",
    color: C.accent,
    icon: "🏢",
    bullets: [
      "Designed enterprise backend workflows on IBM iSeries AS/400 (RPGLE, CLP) using Agile SDLC.",
      "Architected a cloud-native telemetry monitoring & anomaly detection platform using AWS + Isolation Forest ML.",
      "Integrated AWS SNS/SES alerting — reduced manual monitoring by 40%, accelerated response time.",
      "🏆 Recognized as Top 6 MVP in Cognizant's AWS Technical Challenge.",
    ],
    stack: ["AWS EC2", "Lambda", "S3", "CloudWatch", "EventBridge", "SNS/SES", "Grafana", "Streamlit", "Python", "SQL"],
  },
  {
    role: "Django Developer Intern",
    company: "Blaze",
    period: "Jul 2023",
    location: "Madurai",
    color: C.accent3,
    icon: "🔥",
    bullets: [
      "Built Django-based REST APIs to automate stock market data ingestion, processing, and visualization.",
      "Designed backend data pipelines replacing manual analysis workflows — reduced analyst effort by ~60%.",
      "Implemented Google/Facebook OAuth, increasing user registrations by 20%.",
    ],
    stack: ["Python", "Django", "Pyplot", "Git", "HTML5", "CSS"],
  },
];

const PROJECTS = [
  {
    title: "Entrepreneurial Hub SaaS",
    award: "🥈 Finalist Among 25,000 — Jul 2025",
    color: C.accent,
    emoji: "🚀",
    desc: "Cloud-based SaaS platform using Django + AWS streamlining interactions between entrepreneurs, investors, and officials. AI document verification + real-time Power BI dashboards improved tracking efficiency by 60%.",
    stack: ["Python", "Django", "TrOCR", "Power BI", "ML", "AWS S3"],
  },
  {
    title: "Rajasthan Police FIR Classifier",
    award: "🥈 Hackathon Finalist — Jan 2024, Jaipur",
    color: C.accent2,
    emoji: "⚖️",
    desc: "End-to-end ML + OCR pipeline to extract & classify sections from bilingual FIR legal documents. Achieved 80% classification accuracy.",
    stack: ["ML", "NLP", "PowerBI", "Streamlit", "Python", "Git"],
  },
  {
    title: "Smart India Hackathon App",
    award: "🥈 Finalist — Dec 2023",
    color: C.accent3,
    emoji: "🆘",
    desc: "Flutter mobile app for rescue agencies. Firebase backend reduced response times by 25%; operational efficiency improved 30%.",
    stack: ["Flutter", "Firebase", "Gemini API", "ML", "Dart", "Git"],
  },
  {
    title: "AWS Telemetry Monitor",
    award: "⚡ Built @ Cognizant",
    color: C.warn,
    emoji: "📡",
    desc: "Real-time predictive analytics platform on system metrics using Isolation Forest ML. Near-real-time alerting with automated SNS/SES incident response.",
    stack: ["AWS", "Lambda", "Grafana", "Streamlit", "Python", "SQL"],
  },
  {
    title: "Amazon ML Challenge",
    award: "🏆 149th / 5000 Teams — Apr 2023",
    color: C.accent,
    emoji: "📦",
    desc: "ML model to predict product dimensions. Ensemble learning with XGBoost, data cleansing + binary conversion pipeline. Accuracy: 0.589.",
    stack: ["XGBoost", "scikit-learn", "Python", "ML"],
  },
  {
    title: "Smart PDS Platform",
    award: "📄 IEEE Published — Jan 2024",
    color: C.accent2,
    emoji: "🌾",
    desc: "Public Distribution System modernization with seamless online transactions. Published in IEEE.",
    stack: ["Python", "ML", "IEEE"],
  },
];

const PUBLICATIONS = [
  {
    title: "Smart PDS: Transforming Public Distribution System with Seamless Online Transactions",
    venue: "IEEE", date: "January 2024", type: "Journal", color: C.accent,
  },
  {
    title: "AI Legal Assistant for Filing First Information Report",
    venue: "Patent", date: "September 2024", type: "Patent", color: C.accent2,
  },
];

const PROFILES = [
  { name: "GitHub", handle: "github.com/thenu2003", icon: "⬡", color: "#e6edf3", desc: "Open source projects & contributions" },
  { name: "LinkedIn", handle: "in/then-mozhi-s/", icon: "in", color: "#0a66c2", desc: "Professional network" },
  { name: "LeetCode", handle: "50 Days + 100 Days Badge", icon: "◈", color: "#ffa116", desc: "SQL 50 Badge • Oct 2024" },
  { name: "Portfolio", handle: "www.thenmozhi.com", icon: "◎", color: C.accent, desc: "Personal website" },
  { name: "GirlScript", handle: "Open Source Contributor", icon: "★", color: C.accent3, desc: "Summer of Code 2024" },
  { name: "Coding Ninjas", handle: "Campus Ambassador", icon: "◆", color: C.warn, desc: "Dec 2022 – Dec 2023" },
];

// ── PARTICLE CANVAS ───────────────────────────────────────────────────────────
function Particles() {
  const cvs = useRef(null);
  const mouse = useRef({ x: -999, y: -999 });

  useEffect(() => {
    const canvas = cvs.current; if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W, H, pts = [], raf;

    const init = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      const n = Math.min(Math.floor((W * H) / 9000), 110);
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.4,
        c: [C.accent, C.accent2, C.accent3][Math.floor(Math.random() * 3)],
      }));
    };
    init();

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const mx = mouse.current.x, my = mouse.current.y;
      pts.forEach((p, i) => {
        const dx = mx - p.x, dy = my - p.y, d = Math.hypot(dx, dy);
        if (d < 110) { p.vx -= (dx / d) * 0.06; p.vy -= (dy / d) * 0.06; }
        p.vx *= 0.98; p.vy *= 0.98;
        p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.c + "99"; ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], ex = p.x - q.x, ey = p.y - q.y, ed = Math.hypot(ex, ey);
          if (ed < 90) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = C.accent + Math.floor((1 - ed / 90) * 55).toString(16).padStart(2, "0");
            ctx.lineWidth = 0.35; ctx.stroke();
          }
        }
      });
      raf = requestAnimationFrame(draw);
    };
    draw();

    const mm = e => { const t = e.touches?.[0] || e; mouse.current = { x: t.clientX, y: t.clientY }; };
    window.addEventListener("resize", init);
    window.addEventListener("mousemove", mm);
    window.addEventListener("touchmove", mm, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", init); window.removeEventListener("mousemove", mm); window.removeEventListener("touchmove", mm); };
  }, []);

  return <canvas ref={cvs} style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }} />;
}

// ── ANIMATED GRADIENT BLOBS ───────────────────────────────────────────────────
function Blobs({ blobs }) {
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
      {blobs.map((b, i) => (
        <motion.div key={i}
          animate={{ x: [0, b.dx || 20, -(b.dx || 15), 0], y: [0, -(b.dy || 20), b.dy || 25, 0], scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: 9 + i * 2, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute", left: b.x, top: b.y,
            width: b.s || 450, height: b.s || 450,
            background: `radial-gradient(circle, ${b.c} 0%, transparent 70%)`,
            filter: "blur(70px)", transform: "translate(-50%,-50%)",
          }}
        />
      ))}
    </div>
  );
}

// ── TYPEWRITER ────────────────────────────────────────────────────────────────
function TW({ words }) {
  const [idx, setIdx] = useState(0);
  const [txt, setTxt] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[idx % words.length];
    const t = setTimeout(() => {
      if (!del) { setTxt(w.slice(0, txt.length + 1)); if (txt.length + 1 === w.length) setTimeout(() => setDel(true), 1600); }
      else { setTxt(w.slice(0, txt.length - 1)); if (txt.length === 1) { setDel(false); setIdx(i => i + 1); } }
    }, del ? 35 : 75);
    return () => clearTimeout(t);
  }, [txt, del, idx, words]);
  return <span style={{ color: C.accent }}>{txt}<motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.55 }}>|</motion.span></span>;
}

// ── SKILL BAR ─────────────────────────────────────────────────────────────────
function SBar({ s, i }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, x: -24 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: i * 0.07, duration: 0.55 }} style={{ marginBottom: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
        <span style={{ fontSize: 13, color: "#94a3b8" }}>{s.name}</span>
        <span style={{ fontSize: 12, color: s.color, fontFamily: "monospace" }}>{s.pct}%</span>
      </div>
      <div style={{ height: 3, background: "#ffffff0d", borderRadius: 2, overflow: "hidden" }}>
        <motion.div initial={{ width: 0 }} animate={inView ? { width: `${s.pct}%` } : {}} transition={{ delay: i * 0.07 + 0.35, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ height: "100%", background: `linear-gradient(90deg, ${s.color}80, ${s.color})`, boxShadow: `0 0 8px ${s.color}60`, borderRadius: 2 }} />
      </div>
    </motion.div>
  );
}

// ── TAG PILL ──────────────────────────────────────────────────────────────────
function Tag({ t, color }) {
  return <span style={{ fontSize: 11, padding: "3px 9px", background: (color || C.accent) + "18", color: color || C.accent, borderRadius: 4, fontFamily: "monospace", letterSpacing: 0.3 }}>{t}</span>;
}

// ── SECTION HEADING ───────────────────────────────────────────────────────────
function H2({ num, title, sub }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.65 }} style={{ textAlign: "center", marginBottom: 52 }}>
      <div style={{ fontFamily: "monospace", fontSize: 11, letterSpacing: 5, color: C.accent, textTransform: "uppercase", marginBottom: 10 }}>{num}</div>
      <h2 style={{ fontFamily: "'Cabinet Grotesk', 'Outfit', sans-serif", fontSize: "clamp(28px,5vw,50px)", fontWeight: 800, color: "#fff", marginBottom: 10, letterSpacing: -1 }}>{title}</h2>
      {sub && <p style={{ color: C.muted, fontSize: 15, maxWidth: 480, margin: "0 auto" }}>{sub}</p>}
    </motion.div>
  );
}

// ── CUSTOM CURSOR ─────────────────────────────────────────────────────────────
function Cursor() {
  const [p, setP] = useState({ x: -200, y: -200 });
  const [hov, setHov] = useState(false);
  const sx = useSpring(p.x, { stiffness: 220, damping: 22 });
  const sy = useSpring(p.y, { stiffness: 220, damping: 22 });
  useEffect(() => {
    const mv = e => setP({ x: e.clientX, y: e.clientY });
    const ov = e => { if (e.target.closest("button,a,[data-h]")) setHov(true); };
    const ou = () => setHov(false);
    window.addEventListener("mousemove", mv);
    document.addEventListener("mouseover", ov);
    document.addEventListener("mouseout", ou);
    return () => { window.removeEventListener("mousemove", mv); document.removeEventListener("mouseover", ov); document.removeEventListener("mouseout", ou); };
  }, []);
  return (
    <motion.div style={{ position: "fixed", left: sx, top: sy, zIndex: 9999, pointerEvents: "none", width: hov ? 36 : 10, height: hov ? 36 : 10, borderRadius: "50%", background: hov ? "transparent" : C.accent, border: hov ? `1.5px solid ${C.accent}` : "none", transform: "translate(-50%,-50%)", transition: "width 0.2s, height 0.2s, background 0.2s", mixBlendMode: "difference" }} />
  );
}

// ── NAV ───────────────────────────────────────────────────────────────────────
function Nav({ active }) {
  const [open, setOpen] = useState(false);
  const go = id => { document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" }); setOpen(false); };
  return (
    <>
      <motion.nav initial={{ y: -70 }} animate={{ y: 0 }} transition={{ delay: 0.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, padding: "14px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(3,5,8,0.82)", backdropFilter: "blur(18px)", borderBottom: "1px solid #ffffff08" }}>
        <motion.div whileHover={{ scale: 1.04 }} onClick={() => go("home")} style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 18, cursor: "pointer", letterSpacing: -0.5 }}>
          <span style={{ color: C.accent }}>{"{ "}</span><span style={{ color: "#fff" }}>Thenmozhi</span><span style={{ color: C.accent }}>{" }"}</span>
        </motion.div>
        <div className="dnav" style={{ display: "flex", gap: 2 }}>
          {NAV.map(n => (
            <motion.button key={n} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => go(n)}
              style={{ background: active === n.toLowerCase() ? C.accent + "14" : "transparent", border: `1px solid ${active === n.toLowerCase() ? C.accent + "40" : "transparent"}`, color: active === n.toLowerCase() ? C.accent : "#64748b", padding: "5px 12px", borderRadius: 7, cursor: "pointer", fontFamily: "monospace", fontSize: 12, transition: "all 0.2s" }}>{n}</motion.button>
          ))}
        </div>
        <motion.button whileTap={{ scale: 0.9 }} onClick={() => setOpen(!open)} className="mbtn"
          style={{ background: "none", border: "none", cursor: "pointer", display: "none", flexDirection: "column", gap: 4, padding: 4 }}>
          {[0, 1, 2].map(i => <motion.div key={i} animate={open ? (i === 1 ? { opacity: 0 } : i === 0 ? { rotate: 45, y: 8 } : { rotate: -45, y: -8 }) : { rotate: 0, y: 0, opacity: 1 }} style={{ width: 20, height: 2, background: C.accent, borderRadius: 1 }} />)}
        </motion.button>
      </motion.nav>
      <AnimatePresence>
        {open && <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 300, damping: 30 }}
          style={{ position: "fixed", top: 0, right: 0, bottom: 0, width: "72vw", maxWidth: 300, zIndex: 999, background: C.bg2, borderLeft: `1px solid ${C.accent}20`, padding: "76px 24px 24px", display: "flex", flexDirection: "column", gap: 6 }}>
          {NAV.map((n, i) => <motion.button key={n} initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.05 }} onClick={() => go(n)}
            style={{ background: "none", border: "none", color: "#fff", fontFamily: "'Outfit', sans-serif", fontSize: 20, fontWeight: 700, textAlign: "left", cursor: "pointer", padding: "10px 0", borderBottom: "1px solid #ffffff08" }}>{n}</motion.button>)}
        </motion.div>}
      </AnimatePresence>
      <style>{`@media(max-width:768px){.dnav{display:none!important}.mbtn{display:flex!important}}`}</style>
    </>
  );
}

// ── CONTACT FORM ──────────────────────────────────────────────────────────────
function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", msg: "" });
  const [err, setErr] = useState({});
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const validate = () => {
    const e = {};
    if (!f.name.trim()) e.name = "Required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Valid email needed";
    if (f.msg.trim().length < 10) e.msg = "Too short";
    return e;
  };
  const send = async () => {
    const e = validate(); if (Object.keys(e).length) { setErr(e); return; }
    setBusy(true); await new Promise(r => setTimeout(r, 1800)); setBusy(false); setSent(true);
  };
  if (sent) return (
    <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ textAlign: "center", padding: 48 }}>
      <motion.div animate={{ rotate: [0, 12, -12, 0], scale: [1, 1.25, 1] }} transition={{ duration: 0.7 }} style={{ fontSize: 56, marginBottom: 16 }}>✉️</motion.div>
      <h3 style={{ fontFamily: "'Outfit', sans-serif", color: C.accent3, fontSize: 22, marginBottom: 8 }}>Message Sent!</h3>
      <p style={{ color: C.muted, fontSize: 14 }}>I'll respond within 24 hours.</p>
      <motion.button whileHover={{ scale: 1.04 }} onClick={() => { setSent(false); setF({ name: "", email: "", msg: "" }); }}
        style={{ marginTop: 20, padding: "9px 22px", background: C.accent3 + "20", color: C.accent3, border: `1px solid ${C.accent3}40`, borderRadius: 8, cursor: "pointer", fontFamily: "monospace", fontSize: 12 }}>Send Another</motion.button>
    </motion.div>
  );
  const inp = (k) => ({
    width: "100%", padding: "13px 15px", background: "#0a1020", border: `1px solid ${err[k] ? C.warn + "70" : "#ffffff10"}`,
    borderRadius: 9, color: "#fff", fontSize: 13, outline: "none", fontFamily: "monospace", boxSizing: "border-box",
  });
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {[{ k: "name", l: "Name", t: "text", ph: "Your Name" }, { k: "email", l: "Email", t: "email", ph: "you@example.com" }].map(fd => (
        <div key={fd.k}>
          <label style={{ fontSize: 11, color: "#475569", fontFamily: "monospace", display: "block", marginBottom: 5, letterSpacing: 2, textTransform: "uppercase" }}>{fd.l}</label>
          <input type={fd.t} placeholder={fd.ph} value={f[fd.k]} onChange={e => { setF(p => ({ ...p, [fd.k]: e.target.value })); setErr(p => ({ ...p, [fd.k]: "" })); }} style={inp(fd.k)}
            onFocus={e => e.target.style.borderColor = C.accent + "60"} onBlur={e => e.target.style.borderColor = err[fd.k] ? C.warn + "70" : "#ffffff10"} />
          {err[fd.k] && <p style={{ fontSize: 11, color: C.warn, marginTop: 3 }}>{err[fd.k]}</p>}
        </div>
      ))}
      <div>
        <label style={{ fontSize: 11, color: "#475569", fontFamily: "monospace", display: "block", marginBottom: 5, letterSpacing: 2, textTransform: "uppercase" }}>Message</label>
        <textarea rows={5} placeholder="Tell me about your project or opportunity..." value={f.msg} onChange={e => { setF(p => ({ ...p, msg: e.target.value })); setErr(p => ({ ...p, msg: "" })); }} style={{ ...inp("msg"), resize: "none" }}
          onFocus={e => e.target.style.borderColor = C.accent + "60"} onBlur={e => e.target.style.borderColor = err.msg ? C.warn + "70" : "#ffffff10"} />
        {err.msg && <p style={{ fontSize: 11, color: C.warn, marginTop: 3 }}>{err.msg}</p>}
      </div>
      <motion.button whileHover={{ scale: 1.02, boxShadow: `0 0 30px ${C.accent}35` }} whileTap={{ scale: 0.97 }} onClick={send}
        style={{ padding: "15px", background: `linear-gradient(135deg, ${C.accent2}, ${C.accent})`, border: "none", borderRadius: 10, color: "#000", fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
        {busy ? <motion.span animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1 }}>Sending…</motion.span> : "Send Message →"}
      </motion.button>
    </div>
  );
}

// ── PROJECT CARD ──────────────────────────────────────────────────────────────
function ProjectCard({ p, i }) {
  const [hov, setHov] = useState(false);
  const ref = useRef(null);
  const inV = useInView(ref, { once: true, margin: "-5%" });

  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 44, rotateX: 15 }} animate={inV ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ delay: i * 0.09, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.015 }}
      onHoverStart={() => setHov(true)} onHoverEnd={() => setHov(false)}
      style={{ background: hov ? `linear-gradient(145deg,${p.color}12,${C.bg2})` : C.card, border: `1px solid ${hov ? p.color + "50" : "#ffffff08"}`, borderRadius: 18, padding: "24px", cursor: "default", position: "relative", overflow: "hidden", boxShadow: hov ? `0 20px 50px ${p.color}18` : "none", transition: "background 0.3s, border 0.3s, box-shadow 0.3s" }}>
      <AnimatePresence>
        {hov && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 0%,${p.color}0d,transparent 65%)`, pointerEvents: "none" }} />}
      </AnimatePresence>
      <div style={{ fontSize: 30, marginBottom: 10 }}>{p.emoji}</div>
      <div style={{ fontFamily: "monospace", fontSize: 10, color: p.color, marginBottom: 8, letterSpacing: 1 }}>{p.award}</div>
      <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 18, fontWeight: 800, color: "#fff", marginBottom: 10 }}>{p.title}</h3>
      <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.7, marginBottom: 16 }}>{p.desc}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>{p.stack.map(t => <Tag key={t} t={t} color={p.color} />)}</div>
    </motion.div>
  );
}

// ── MAIN ──────────────────────────────────────────────────────────────────────
export default function Portfolio() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&display=swap";
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    const ids = NAV.map(n => n.toLowerCase());
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { threshold: 0.3 });
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const S = ({ id, children, style = {} }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-8%" });
    return (
      <motion.section id={id} ref={ref} initial={{ opacity: 0, y: 50 }} animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        style={{ minHeight: "100vh", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "center", padding: "88px 24px 48px", ...style }}>
        {children}
      </motion.section>
    );
  };

  return (
    <div style={{ background: C.bg, color: C.text, fontFamily: "'Outfit', sans-serif", overflowX: "hidden" }}>
      <style>{`
        *{margin:0;padding:0;box-sizing:border-box}
        html{scroll-behavior:smooth}
        ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-track{background:${C.bg}}::-webkit-scrollbar-thumb{background:${C.accent}50;border-radius:2px}
        ::selection{background:${C.accent}25;color:${C.accent}}
        @media(hover:none){.cur{display:none}}
        button,a{font-family:inherit}
      `}</style>

      <Cursor />
      <Particles />
      <Nav active={active} />

      {/* ════ HERO ════════════════════════════════════════════════════ */}
      <section id="home" style={{ minHeight: "100vh", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <Blobs blobs={[
          { x: "15%", y: "25%", c: C.accent2 + "30", s: 500 },
          { x: "75%", y: "55%", c: C.accent + "25", s: 420, dx: 30 },
          { x: "45%", y: "80%", c: C.accent3 + "20", s: 360 },
        ]} />

        <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "0 24px", maxWidth: 820, margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>

            {/* Avatar ring */}
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              style={{
                width: 96, height: 96, borderRadius: "50%", margin: "0 auto 28px", position: "relative",
                background: `conic-gradient(${C.accent}, ${C.accent2}, ${C.accent3}, ${C.accent})`,
                padding: 3, display: "flex", alignItems: "center", justifyContent: "center"
              }}>
              <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: `linear-gradient(135deg, ${C.accent2}30, ${C.bg})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36 }}>
                🤖
              </div>
            </motion.div>

            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              style={{ fontFamily: "monospace", fontSize: 11, letterSpacing: 5, color: C.accent3, textTransform: "uppercase", marginBottom: 18 }}>
              Available for Opportunities · Chennai, India
            </motion.p>

            <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.85 }}
              style={{ fontFamily: "'Outfit', sans-serif", fontSize: "clamp(38px,8.5vw,82px)", fontWeight: 800, lineHeight: 1, marginBottom: 18, letterSpacing: -2 }}>
              Thenmozhi S
            </motion.h1>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }}
              style={{ fontFamily: "'Outfit', sans-serif", fontSize: "clamp(16px,2.8vw,26px)", marginBottom: 22, color: "#94a3b8" }}>
              I build{" "}<TW words={["AI/ML Systems", "Cloud Platforms", "Django APIs", "Flutter Apps", "Data Pipelines", "Full-Stack Products"]} />
            </motion.div>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}
              style={{ color: C.muted, maxWidth: 540, margin: "0 auto 40px", lineHeight: 1.85, fontSize: 14 }}>
              B.Tech AI & Data Science @ PSNA College (CGPA 8.79) · Django Developer · AWS Cloud Builder · Top 6 MVP @ Cognizant AWS Challenge
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }}
              style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <motion.button whileHover={{ scale: 1.05, boxShadow: `0 0 40px ${C.accent}45` }} whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                style={{ padding: "14px 34px", background: `linear-gradient(135deg, ${C.accent2}, ${C.accent})`, border: "none", borderRadius: 11, color: "#000", fontWeight: 800, fontSize: 15, cursor: "pointer" }}>
                Hire Me ✦
              </motion.button>
              <motion.a href="mailto:thenmozhis209@gmail.com" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                style={{ padding: "14px 34px", background: "transparent", border: `1px solid #ffffff18`, borderRadius: 11, color: "#fff", fontWeight: 600, fontSize: 15, cursor: "pointer", textDecoration: "none", display: "inline-block", transition: "border 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = C.accent3 + "60"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "#ffffff18"}>
                thenmozhis209@gmail.com
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6 }}
              style={{ display: "flex", gap: 36, justifyContent: "center", marginTop: 60, flexWrap: "wrap" }}>
              {[["8.79", "CGPA"], ["Top 6", "Cognizant MVP"], ["149th", "Amazon ML / 5k"], ["80%", "FIR Accuracy"], ["2", "IEEE + Patent"]].map(([n, l]) => (
                <div key={l} style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 26, fontWeight: 800, color: C.accent, lineHeight: 1 }}>{n}</div>
                  <div style={{ fontSize: 10, color: "#475569", letterSpacing: 2, textTransform: "uppercase", marginTop: 4 }}>{l}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* scroll cue */}
        <motion.div animate={{ opacity: [0.3, 1, 0.3], y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 2.2 }}
          style={{ position: "absolute", bottom: 30, left: "50%", transform: "translateX(-50%)", zIndex: 2 }}>
          <div style={{ width: 22, height: 36, border: `1.5px solid ${C.accent}35`, borderRadius: 11, display: "flex", justifyContent: "center", paddingTop: 5 }}>
            <motion.div animate={{ y: [0, 9, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} style={{ width: 3, height: 7, background: C.accent, borderRadius: 2 }} />
          </div>
        </motion.div>
      </section>

      {/* ════ ABOUT ═══════════════════════════════════════════════════ */}
      <S id="about" style={{ background: `linear-gradient(180deg, ${C.bg}, ${C.bg2})` }}>
        <Blobs blobs={[{ x: "80%", y: "20%", c: C.accent + "20", s: 380 }, { x: "10%", y: "70%", c: C.accent2 + "22", s: 320 }]} />
        <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%", position: "relative", zIndex: 2 }}>
          <H2 num="01 // About" title="Who I Am" sub="B.Tech AI & Data Science student — builder, researcher, cloud architect." />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px,1fr))", gap: 24 }}>
            {[
              { icon: "🎓", title: "Education", text: "B.Tech Artificial Intelligence & Data Science, PSNA College of Engineering & Technology, Dindigul (2021–2025). CGPA: 8.79. Schooled at St. Joseph's Matric Hr Sec School, Madurai — 10th: 89.9% | 12th: 88.8%." },
              { icon: "☁️", title: "Cloud & Systems", text: "Designed and deployed a cloud-native anomaly detection platform at Cognizant using AWS EC2, Lambda, S3, CloudWatch, EventBridge, and SNS/SES. Recognized as Top 6 MVP." },
              { icon: "🧠", title: "AI / ML", text: "Hands-on with scikit-learn, TensorFlow, PyTorch, spaCy, Hugging Face, and OpenCV. Built OCR+NLP pipelines, anomaly detectors, and product dimension predictors." },
              { icon: "🌏", title: "Impact", text: "Finalist in national hackathons. IEEE published author. Patent holder. Open source contributor at GirlScript Summer of Code 2024." },
            ].map((c, i) => (
              <motion.div key={c.title} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.65 }}
                whileHover={{ y: -4, borderColor: C.accent + "30" }}
                style={{ background: C.card, border: "1px solid #ffffff08", borderRadius: 18, padding: "28px 24px", transition: "border 0.25s" }}>
                <div style={{ fontSize: 34, marginBottom: 14 }}>{c.icon}</div>
                <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 10 }}>{c.title}</h3>
                <p style={{ color: C.muted, lineHeight: 1.8, fontSize: 13 }}>{c.text}</p>
              </motion.div>
            ))}
          </div>

          {/* Cert badge */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 }}
            style={{ marginTop: 36, display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            {[
              { label: "📗 LeetCode 50-Day Badge", c: "#ffa116" },
              { label: "📘 LeetCode 100-Day Badge", c: "#ffa116" },
              { label: "🗄️ LeetCode SQL 50", c: "#ffa116" },
              { label: "☁️ AWS AI Practitioner (In Progress)", c: C.accent },
              { label: "📌 GirlScript SoC Contributor", c: C.accent3 },
              { label: "🎯 Coding Ninjas Ambassador", c: C.warn },
            ].map(b => (
              <motion.div key={b.label} whileHover={{ scale: 1.05 }}
                style={{ padding: "8px 16px", background: b.c + "14", border: `1px solid ${b.c}30`, borderRadius: 20, fontSize: 12, color: b.c, fontWeight: 600 }}>{b.label}</motion.div>
            ))}
          </motion.div>
        </div>
      </S>

      {/* ════ EXPERIENCE ══════════════════════════════════════════════ */}
      <S id="experience" style={{ background: C.bg2 }}>
        <Blobs blobs={[{ x: "20%", y: "30%", c: C.accent3 + "18", s: 400 }, { x: "80%", y: "65%", c: C.accent2 + "18", s: 350 }]} />
        <div style={{ maxWidth: 900, margin: "0 auto", width: "100%", position: "relative", zIndex: 2 }}>
          <H2 num="02 // Experience" title="Work History" sub="Building real products, solving real problems." />
          <div style={{ position: "relative" }}>
            {/* timeline line */}
            <div style={{ position: "absolute", left: 20, top: 0, bottom: 0, width: 2, background: `linear-gradient(${C.accent}, ${C.accent3})`, borderRadius: 1, opacity: 0.25 }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 36, paddingLeft: 56 }}>
              {EXPERIENCE.map((ex, i) => (
                <motion.div key={ex.company} initial={{ opacity: 0, x: -28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15, duration: 0.65 }}>
                  {/* dot */}
                  <div style={{ position: "absolute", left: 10, width: 20, height: 20, borderRadius: "50%", background: ex.color + "30", border: `2px solid ${ex.color}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, marginTop: 4 }}>{ex.icon}</div>

                  <div style={{ background: C.card, border: `1px solid ${ex.color}20`, borderRadius: 18, padding: "28px 28px 24px" }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = ex.color + "50"}
                    onMouseLeave={e => e.currentTarget.style.borderColor = ex.color + "20"}>
                    <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
                      <div>
                        <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 20, fontWeight: 800, color: "#fff" }}>{ex.role}</h3>
                        <div style={{ color: ex.color, fontWeight: 700, fontSize: 15, marginTop: 3 }}>{ex.company}</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontFamily: "monospace", fontSize: 12, color: C.muted }}>{ex.period}</div>
                        <div style={{ fontFamily: "monospace", fontSize: 11, color: "#334155", marginTop: 3 }}>📍 {ex.location}</div>
                      </div>
                    </div>
                    <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8, marginBottom: 18 }}>
                      {ex.bullets.map((b, bi) => (
                        <motion.li key={bi} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: bi * 0.07 + 0.3 }}
                          style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.7, paddingLeft: 16, position: "relative" }}>
                          <span style={{ position: "absolute", left: 0, color: ex.color }}>›</span>{b}
                        </motion.li>
                      ))}
                    </ul>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {ex.stack.map(t => <Tag key={t} t={t} color={ex.color} />)}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </S>

      {/* ════ PROJECTS ════════════════════════════════════════════════ */}
      <S id="projects" style={{ background: `linear-gradient(180deg,${C.bg2},${C.bg})` }}>
        <Blobs blobs={[{ x: "70%", y: "15%", c: C.accent + "18", s: 420 }, { x: "15%", y: "70%", c: C.warn + "14", s: 360 }]} />
        <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", position: "relative", zIndex: 2 }}>
          <H2 num="03 // Projects" title="Things I've Built" sub="Hackathon wins, production deployments, and research." />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px,1fr))", gap: 22 }}>
            {PROJECTS.map((p, i) => (
              <ProjectCard key={p.title} p={p} i={i} />
            ))}
          </div>
        </div>
      </S>

      {/* ════ SKILLS ══════════════════════════════════════════════════ */}
      <S id="skills" style={{ background: C.bg }}>
        <Blobs blobs={[{ x: "50%", y: "40%", c: C.accent2 + "18", s: 500 }]} />
        <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%", position: "relative", zIndex: 2 }}>
          <H2 num="04 // Skills" title="My Toolkit" sub="Languages, frameworks, cloud, and ML." />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, marginBottom: 48 }} className="skills-grid">
            <div>
              <div style={{ fontFamily: "monospace", fontSize: 11, color: C.accent, letterSpacing: 4, textTransform: "uppercase", marginBottom: 24 }}>Proficiency</div>
              {SKILL_BARS.map((s, i) => <SBar key={s.name} s={s} i={i} />)}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              {[
                { label: "Languages", items: SKILLS_LANG, color: C.accent },
                { label: "Frameworks", items: SKILLS_FW, color: C.accent2 },
                { label: "Cloud (AWS)", items: SKILLS_CLOUD, color: C.accent3 },
                { label: "ML / AI", items: SKILLS_ML, color: C.warn },
                { label: "Tools", items: SKILLS_TOOLS, color: C.accent },
              ].map((g, gi) => (
                <motion.div key={g.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: gi * 0.08 }}>
                  <div style={{ fontFamily: "monospace", fontSize: 10, color: g.color, letterSpacing: 3, textTransform: "uppercase", marginBottom: 10 }}>{g.label}</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>{g.items.map(t => <Tag key={t} t={t} color={g.color} />)}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        <style>{`@media(max-width:640px){.skills-grid{grid-template-columns:1fr!important}}`}</style>
      </S>

      {/* ════ PUBLICATIONS ════════════════════════════════════════════ */}
      <S id="publications" style={{ background: C.bg2 }}>
        <Blobs blobs={[{ x: "85%", y: "30%", c: C.accent2 + "20", s: 350 }]} />
        <div style={{ maxWidth: 800, margin: "0 auto", width: "100%", position: "relative", zIndex: 2 }}>
          <H2 num="05 // Publications" title="Research & Patents" sub="Published work in IEEE and a filed patent." />
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {PUBLICATIONS.map((pub, i) => (
              <motion.div key={pub.title}
                initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12, duration: 0.6 }}
                whileHover={{ x: 6 }}
                style={{ background: C.card, border: `1px solid ${pub.color}20`, borderRadius: 16, padding: "28px 28px", cursor: "default", transition: "border 0.25s" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = pub.color + "50"}
                onMouseLeave={e => e.currentTarget.style.borderColor = pub.color + "20"}>
                <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <div style={{ width: 42, height: 42, borderRadius: 10, background: pub.color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
                    {pub.type === "Patent" ? "🔒" : "📄"}
                  </div>
                  <div>
                    <span style={{ fontSize: 11, padding: "2px 8px", background: pub.color + "18", color: pub.color, borderRadius: 4, fontFamily: "monospace", letterSpacing: 1, marginBottom: 8, display: "inline-block" }}>{pub.type} · {pub.venue} · {pub.date}</span>
                    <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 17, fontWeight: 700, color: "#fff", lineHeight: 1.5 }}>{pub.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </S>

      {/* ════ PROFILES ════════════════════════════════════════════════ */}
      <S id="profiles" style={{ background: `linear-gradient(180deg,${C.bg2},${C.bg})` }}>
        <Blobs blobs={[{ x: "20%", y: "50%", c: C.accent3 + "18", s: 380 }]} />
        <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%", position: "relative", zIndex: 2 }}>
          <H2 num="06 // Profiles" title="Find Me Online" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))", gap: 18 }}>
            {PROFILES.map((p, i) => (
              <motion.a key={p.name} href={p.name === "Portfolio" ? "https://www.thenmozhi.com" : p.name === "GitHub" ? "https://github.com/thenu2003" : p.name === "LinkedIn" ? "https://linkedin.com/in/then-mozhi-s/" : p.name === "LeetCode" ? "https://leetcode.com" : "#"}
                target="_blank" rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.88, y: 18 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5, type: "spring", stiffness: 220 }}
                whileHover={{ y: -6, boxShadow: `0 18px 44px ${p.color}18` }}
                style={{ display: "block", padding: "22px", background: C.card, border: "1px solid #ffffff08", borderRadius: 16, textDecoration: "none", transition: "border 0.25s, box-shadow 0.3s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = p.color + "40"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#ffffff08"; }}>
                <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 10 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 10, background: p.color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, color: p.color, fontWeight: 800, flexShrink: 0 }}>{p.icon}</div>
                  <div>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: "#fff", fontSize: 15 }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: C.muted, fontFamily: "monospace" }}>{p.handle}</div>
                  </div>
                </div>
                <p style={{ fontSize: 12, color: p.color + "cc" }}>{p.desc}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </S>

      {/* ════ CONTACT ═════════════════════════════════════════════════ */}
      <S id="contact" style={{ background: C.bg }}>
        <Blobs blobs={[{ x: "60%", y: "30%", c: C.accent + "18", s: 400 }, { x: "15%", y: "65%", c: C.accent2 + "18", s: 320 }]} />
        <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%", position: "relative", zIndex: 2 }}>
          <H2 num="07 // Contact" title="Let's Connect" sub="Open to internships, full-time roles, and collaborations." />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 48 }}>
            <motion.div initial={{ opacity: 0, x: -28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }}>
              <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 22, fontWeight: 800, marginBottom: 22 }}>Get In Touch</h3>
              <p style={{ color: C.muted, lineHeight: 1.85, fontSize: 14, marginBottom: 30 }}>
                Whether you have a role in mind, want to collaborate on an AI project, or just want to say hi — I'd love to hear from you!
              </p>
              {[
                { icon: "✉️", label: "Email", val: "thenmozhis209@gmail.com", href: "mailto:thenmozhis209@gmail.com" },
                { icon: "📞", label: "Phone", val: "+91 9994216181", href: "tel:+919994216181" },
                { icon: "🌐", label: "Website", val: "www.thenmozhi.com", href: "https://www.thenmozhi.com" },
                { icon: "📍", label: "Location", val: "Chennai / Madurai, TN, India" },
              ].map(c => (
                <div key={c.label} style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 16 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: C.accent + "14", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>{c.icon}</div>
                  <div>
                    <div style={{ fontSize: 10, color: "#475569", letterSpacing: 2, textTransform: "uppercase", marginBottom: 2 }}>{c.label}</div>
                    {c.href ? <a href={c.href} style={{ color: "#cbd5e1", fontSize: 13, textDecoration: "none" }} onMouseEnter={e => e.target.style.color = C.accent} onMouseLeave={e => e.target.style.color = "#cbd5e1"}>{c.val}</a>
                      : <div style={{ color: "#cbd5e1", fontSize: 13 }}>{c.val}</div>}
                  </div>
                </div>
              ))}

              {/* Social links */}
              <div style={{ display: "flex", gap: 10, marginTop: 28 }}>
                {[
                  { icon: "⬡", label: "GitHub", href: "https://github.com/thenu2003", color: "#e6edf3" },
                  { icon: "in", label: "LinkedIn", href: "https://linkedin.com/in/then-mozhi-s/", color: "#0a66c2" },
                  { icon: "✉", label: "Email", href: "mailto:thenmozhis209@gmail.com", color: C.accent },
                  { icon: "◎", label: "Site", href: "https://www.thenmozhi.com", color: C.accent3 },
                ].map(s => (
                  <motion.a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                    whileHover={{ y: -4, scale: 1.15 }}
                    style={{ width: 44, height: 44, borderRadius: 12, background: "#0a1020", border: "1px solid #ffffff10", display: "flex", alignItems: "center", justifyContent: "center", color: "#64748b", textDecoration: "none", fontSize: 16, fontWeight: 800, fontFamily: "'Outfit', sans-serif", transition: "color 0.2s, border 0.2s" }}
                    onMouseEnter={e => { e.currentTarget.style.color = s.color; e.currentTarget.style.borderColor = s.color + "50"; }}
                    onMouseLeave={e => { e.currentTarget.style.color = "#64748b"; e.currentTarget.style.borderColor = "#ffffff10"; }}
                    title={s.label}>{s.icon}</motion.a>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }}>
              <div style={{ background: C.card, border: "1px solid #ffffff08", borderRadius: 20, padding: "30px" }}>
                <ContactForm />
              </div>
            </motion.div>
          </div>
        </div>
      </S>

      {/* ════ FOOTER ══════════════════════════════════════════════════ */}
      <footer style={{ padding: "28px 24px", borderTop: "1px solid #ffffff06", textAlign: "center" }}>
        <p style={{ fontSize: 12, color: "#334155", fontFamily: "monospace" }}>
          <span style={{ color: C.accent }}>{"{ "}</span>Thenmozhi S<span style={{ color: C.accent }}>{" }"}</span>
          {" · "}Built with ❤️ · {new Date().getFullYear()}
          {" · "}
          <a href="mailto:thenmozhis209@gmail.com" style={{ color: C.muted, textDecoration: "none" }}>thenmozhis209@gmail.com</a>
        </p>
      </footer>
    </div>
  );
}
