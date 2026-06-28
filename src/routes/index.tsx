import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Download, Mail, Linkedin, MessageCircle, Github, MapPin, ArrowRight, ArrowUpRight,
  Briefcase, GraduationCap, Award, Sparkles, TrendingUp, Wallet, BarChart3, LineChart,
  PieChart, Target, FileSpreadsheet, Database, Code2, Languages, Quote, Calendar,
  CheckCircle2, Search, Menu, X,
} from "lucide-react";
import heroPortrait from "@/assets/hero-portrait.jpg";
import dashBudget from "@/assets/dash-budget.jpg";
import dashCashflow from "@/assets/dash-cashflow.jpg";
import dashProfit from "@/assets/dash-profit.jpg";
import dashKpi from "@/assets/dash-kpi.jpg";
import dashSales from "@/assets/dash-sales.jpg";
import dashExpense from "@/assets/dash-expense.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arya Pratama — Finance Professional & Analyst" },
      { name: "description", content: "Finance professional dengan 7+ tahun pengalaman: budgeting, forecasting, cash flow, dashboard Power BI." },
      { property: "og:title", content: "Arya Pratama — Finance Professional" },
      { property: "og:description", content: "Budgeting • Forecasting • Cash Flow • Power BI Dashboards" },
    ],
  }),
  component: Index,
});

/* -------------------------------------------------- helpers */

function useCounter(target: number, duration = 1800, decimals = 0) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (t: number) => {
            const p = Math.min(1, (t - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(target * eased);
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [target, duration]);
  return { ref, value: decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString("id-ID") };
}

function Counter({ to, suffix = "", prefix = "", decimals = 0 }: { to: number; suffix?: string; prefix?: string; decimals?: number }) {
  const { ref, value } = useCounter(to, 1800, decimals);
  return <span ref={ref}>{prefix}{value}{suffix}</span>;
}

/* -------------------------------------------------- nav */

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Dashboards", href: "#dashboards" },
  { label: "Contact", href: "#contact" },
];

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? "py-3" : "py-5"}`}>
      <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}>
        <div className={`flex items-center justify-between rounded-2xl px-4 sm:px-6 h-[68px] ${scrolled ? "glass-strong" : "glass"}`}>
          <a href="#home" className="flex items-center gap-2 font-display font-bold tracking-tight">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl" style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-glow)" }}>
              <Sparkles className="h-4 w-4 text-white" />
            </span>
            <span className="text-lg">Arya<span className="text-gradient-2">.fin</span></span>
          </a>
          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-white/5">
                {n.label}
              </a>
            ))}
          </nav>
          <div className="hidden lg:flex items-center gap-2">
            <button className="btn-ghost h-10 px-3 inline-flex items-center gap-2 text-sm"><Search className="h-4 w-4" />Search</button>
            <a href="#contact" className="btn-primary h-10 inline-flex items-center gap-2 text-sm">Let's Talk <ArrowRight className="h-4 w-4" /></a>
          </div>
          <button className="lg:hidden text-foreground" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {open && (
          <div className="lg:hidden mt-2 glass-strong rounded-2xl p-4 space-y-1">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-white/5">{n.label}</a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="btn-primary w-full mt-2 inline-flex items-center justify-center gap-2 text-sm">Let's Talk <ArrowRight className="h-4 w-4" /></a>
          </div>
        )}
      </div>
    </header>
  );
}

/* -------------------------------------------------- sections */

function Section({ id, eyebrow, title, subtitle, children, center }: { id?: string; eyebrow?: string; title?: React.ReactNode; subtitle?: string; children: React.ReactNode; center?: boolean }) {
  return (
    <section id={id} className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {(eyebrow || title || subtitle) && (
          <div className={`mb-12 ${center ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}`}>
            {eyebrow && (
              <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium glass mb-4`}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-cyan)", boxShadow: "0 0 12px var(--neon-cyan)" }} />
                <span className="text-muted-foreground uppercase tracking-widest">{eyebrow}</span>
              </div>
            )}
            {title && <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">{title}</h2>}
            {subtitle && <p className="mt-4 text-muted-foreground text-base sm:text-lg">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
      <div className="absolute inset-0" style={{ backgroundImage: "var(--gradient-hero)" }} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium glass mb-6">
              <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ background: "#22c55e", boxShadow: "0 0 12px #22c55e" }} />
              <span className="text-muted-foreground">Available for new projects · Jakarta, ID</span>
            </div>
            <p className="text-muted-foreground mb-3">Hello, I'm</p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
              Arya Pratama —<br />
              <span className="text-gradient">Finance Professional</span> &<br />
              <span className="text-gradient-2">Business Analyst</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground/90 font-medium">
              Financial Analyst · Budget Planning · Forecasting · Business Intelligence
            </p>
            <p className="mt-6 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed">
              Saya membantu perusahaan mengambil keputusan bisnis melalui analisis keuangan, budgeting, forecasting, cash flow management, serta dashboard yang mudah dipahami.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#" className="btn-primary inline-flex items-center gap-2"><Download className="h-4 w-4" /> Download CV</a>
              <a href="#projects" className="btn-ghost inline-flex items-center gap-2">View Projects <ArrowRight className="h-4 w-4" /></a>
            </div>
            <div className="mt-8 flex items-center gap-3 text-sm">
              <a href="#" aria-label="LinkedIn" className="inline-flex h-10 w-10 items-center justify-center rounded-xl glass hover:text-[color:var(--neon-cyan)] transition-colors"><Linkedin className="h-4 w-4" /></a>
              <a href="mailto:hello@aryapratama.id" aria-label="Email" className="inline-flex h-10 w-10 items-center justify-center rounded-xl glass hover:text-[color:var(--neon-pink)] transition-colors"><Mail className="h-4 w-4" /></a>
              <a href="#" aria-label="WhatsApp" className="inline-flex h-10 w-10 items-center justify-center rounded-xl glass hover:text-[color:var(--neon-cyan)] transition-colors"><MessageCircle className="h-4 w-4" /></a>
              <a href="#" aria-label="GitHub" className="inline-flex h-10 w-10 items-center justify-center rounded-xl glass hover:text-foreground transition-colors"><Github className="h-4 w-4" /></a>
              <span className="ml-2 text-muted-foreground hidden sm:inline">hello@aryapratama.id · +62 812 0000 0000</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative animate-float">
              <div className="absolute -inset-6 rounded-[2rem] opacity-60 blur-2xl" style={{ background: "var(--gradient-primary)" }} />
              <div className="relative rounded-[28px] overflow-hidden glass-strong neon-border p-2">
                <img src={heroPortrait} alt="Arya Pratama, Finance Professional" width={896} height={1024} className="w-full h-auto rounded-[22px] object-cover" />
                <div className="absolute left-5 right-5 bottom-5 glass-strong rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Current Project</p>
                    <p className="font-semibold">FY26 Budget & Forecast</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Status</p>
                    <p className="font-semibold text-gradient-2">On Track · 97%</p>
                  </div>
                </div>
              </div>
              {/* floating stat */}
              <div className="absolute -left-6 top-10 hidden sm:block glass-strong rounded-2xl p-3 pr-4 animate-pulse-glow">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xl inline-flex items-center justify-center" style={{ background: "var(--gradient-secondary)" }}>
                    <TrendingUp className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="text-[11px] text-muted-foreground leading-none">Forecast Accuracy</p>
                    <p className="font-bold text-lg leading-tight">99.2%</p>
                  </div>
                </div>
              </div>
              <div className="absolute -right-4 bottom-28 hidden sm:block glass-strong rounded-2xl p-3 pr-4">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xl inline-flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
                    <Wallet className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="text-[11px] text-muted-foreground leading-none">Budget Managed</p>
                    <p className="font-bold text-lg leading-tight">Rp 25 M+</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick stats strip */}
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {[
            { icon: BarChart3, label: "Years Experience", value: "7+" },
            { icon: FileSpreadsheet, label: "Financial Reports", value: "120+" },
            { icon: LineChart, label: "Dashboards Built", value: "50+" },
            { icon: Target, label: "Forecast Accuracy", value: "99%" },
          ].map((s) => (
            <div key={s.label} className="glass rounded-2xl p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl inline-flex items-center justify-center" style={{ background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.3)" }}>
                <s.icon className="h-5 w-5 text-[color:var(--neon-cyan)]" />
              </div>
              <div>
                <p className="text-lg sm:text-xl font-bold leading-tight text-gradient">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section id="about" eyebrow="About Me" title={<>Finance professional yang menerjemahkan <span className="text-gradient">data jadi keputusan</span>.</>} subtitle="Lebih dari 5 tahun di bidang budgeting, financial reporting, forecasting, cost control, dan business analysis. Terbiasa menggunakan Excel, ERP, SQL, dan Power BI untuk menghasilkan insight yang mendukung pengambilan keputusan.">
      <div className="grid lg:grid-cols-3 gap-5">
        {[
          { icon: Wallet, t: "Budgeting & Planning", d: "Menyusun annual budget, rolling forecast, dan variance analysis untuk perusahaan multi-divisi." },
          { icon: LineChart, t: "Business Intelligence", d: "Membangun dashboard Power BI / Tableau yang mengubah data ERP menjadi insight executive-level." },
          { icon: Target, t: "Performance & Strategy", d: "Analisa KPI, profitability, dan cost driver untuk mendorong efisiensi operasional perusahaan." },
        ].map((c) => (
          <div key={c.t} className="glass rounded-2xl p-6 hover:-translate-y-1 transition-transform">
            <div className="h-11 w-11 rounded-xl inline-flex items-center justify-center mb-4" style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-soft)" }}>
              <c.icon className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">{c.t}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{c.d}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

const ACHIEVEMENTS = [
  { icon: Calendar, value: 7, suffix: "+", label: "Tahun Pengalaman" },
  { icon: FileSpreadsheet, value: 120, suffix: "+", label: "Laporan Keuangan" },
  { icon: TrendingUp, value: 15, suffix: "%", label: "Efisiensi Budget" },
  { icon: Wallet, value: 25, suffix: " M+", prefix: "Rp ", label: "Budget yang Dikelola" },
  { icon: BarChart3, value: 50, suffix: "+", label: "Dashboard Dibuat" },
  { icon: Target, value: 99, suffix: "%", label: "Akurasi Forecast" },
];

function Achievements() {
  return (
    <Section id="achievements" eyebrow="Achievements" title={<>Angka yang membuktikan <span className="text-gradient-2">dampak nyata</span>.</>}>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {ACHIEVEMENTS.map((a) => (
          <div key={a.label} className="glass rounded-2xl p-6 relative overflow-hidden group">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full blur-3xl opacity-30 group-hover:opacity-60 transition-opacity" style={{ background: "var(--gradient-primary)" }} />
            <div className="relative">
              <div className="h-11 w-11 rounded-xl inline-flex items-center justify-center mb-4 glass">
                <a.icon className="h-5 w-5 text-[color:var(--neon-cyan)]" />
              </div>
              <p className="text-4xl sm:text-5xl font-bold tracking-tight text-gradient">
                <Counter to={a.value} prefix={a.prefix} suffix={a.suffix} />
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{a.label}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

const EXPERIENCES = [
  {
    role: "Senior Finance Analyst",
    company: "PT ABC Indonesia",
    period: "2023 — Sekarang",
    points: ["Budget Planning", "Financial Reporting", "Cash Flow Analysis", "Variance Analysis", "Business Performance"],
  },
  {
    role: "Finance Officer",
    company: "PT XYZ",
    period: "2020 — 2023",
    points: ["AP / AR", "Payroll", "Tax", "Reconciliation", "Financial Statement"],
  },
  {
    role: "Junior Accountant",
    company: "PT Bumi Sentosa",
    period: "2018 — 2020",
    points: ["General Ledger", "Journal Entry", "Audit Support", "Bank Recon"],
  },
];

function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title={<>Perjalanan karier di <span className="text-gradient">finance & analytics</span>.</>}>
      <div className="relative">
        <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px" style={{ background: "linear-gradient(to bottom, transparent, rgba(124,58,237,0.6), rgba(0,212,255,0.6), transparent)" }} />
        <div className="space-y-8">
          {EXPERIENCES.map((e, i) => (
            <div key={e.role} className={`relative grid sm:grid-cols-2 gap-6 sm:gap-12 items-start ${i % 2 ? "sm:[&>*:first-child]:order-2" : ""}`}>
              <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 mt-2 h-3 w-3 rounded-full ring-4 ring-background" style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-glow)" }} />
              <div className={`pl-12 sm:pl-0 ${i % 2 ? "sm:text-left sm:pl-12" : "sm:text-right sm:pr-12"}`}>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{e.period}</p>
                <h3 className="text-2xl font-semibold mt-1">{e.role}</h3>
                <p className="text-[color:var(--neon-cyan)] font-medium">{e.company}</p>
              </div>
              <div className={`pl-12 sm:pl-0 ${i % 2 ? "sm:pr-12" : "sm:pl-12"}`}>
                <div className="glass rounded-2xl p-5">
                  <div className="flex items-center gap-2 mb-3 text-muted-foreground">
                    <Briefcase className="h-4 w-4" />
                    <span className="text-xs uppercase tracking-widest">Key Areas</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {e.points.map((p) => (
                      <span key={p} className="text-xs px-3 py-1.5 rounded-full glass border border-white/10 text-foreground/90">{p}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

const SKILL_GROUPS = [
  {
    title: "Finance",
    icon: Wallet,
    items: [
      ["Financial Statement", 95], ["Budgeting", 92], ["Forecasting", 90],
      ["Cash Flow", 90], ["Cost Control", 88], ["Profitability Analysis", 86], ["Risk Analysis", 80],
    ] as [string, number][],
  },
  {
    title: "Data & Analytics",
    icon: BarChart3,
    items: [
      ["Excel Advanced", 96], ["Power BI", 92], ["SQL", 85],
      ["Tableau", 80], ["Python", 70], ["Google Sheets", 90],
    ] as [string, number][],
  },
  {
    title: "ERP Systems",
    icon: Database,
    items: [
      ["SAP", 85], ["Oracle", 78], ["Accurate", 88], ["Odoo", 75], ["MS Dynamics", 72],
    ] as [string, number][],
  },
];

function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title={<>Toolkit untuk <span className="text-gradient-2">finance & data</span>.</>}>
      <div className="grid lg:grid-cols-3 gap-5">
        {SKILL_GROUPS.map((g) => (
          <div key={g.title} className="glass rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-10 w-10 rounded-xl inline-flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
                <g.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-xl font-semibold">{g.title}</h3>
            </div>
            <div className="space-y-4">
              {g.items.map(([name, pct]) => (
                <div key={name}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-foreground/90">{name}</span>
                    <span className="text-muted-foreground">{pct}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "var(--gradient-primary)", boxShadow: "0 0 12px rgba(124,58,237,.6)" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

const TECH = [
  "Excel", "Power BI", "SQL", "Python", "SAP", "Oracle",
  "Tableau", "Google Sheets", "Looker Studio", "Power Query", "DAX", "Accurate",
];

function TechStack() {
  return (
    <Section id="tech" eyebrow="Tech Stack" title={<>Stack yang dipakai sehari-hari.</>}>
      <div className="flex flex-wrap gap-3">
        {TECH.map((t) => (
          <div key={t} className="glass rounded-xl px-4 py-3 flex items-center gap-2 hover:-translate-y-0.5 transition-transform">
            <span className="h-2 w-2 rounded-full" style={{ background: "var(--gradient-secondary)" }} />
            <span className="font-medium">{t}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

const PROJECTS = [
  { title: "Budget Planning Dashboard", img: dashBudget, tools: ["Excel", "Power BI"], result: "Budget Rp 15 M · Forecast Accuracy 97%", span: "lg:col-span-2 lg:row-span-2", desc: "End-to-end annual budgeting dengan rolling forecast bulanan & variance analysis." },
  { title: "Cash Flow Dashboard", img: dashCashflow, tools: ["SQL", "Power BI"], result: "Monitoring cash flow harian", span: "lg:col-span-2", desc: "Real-time monitoring posisi kas & projeksi 90 hari." },
  { title: "Sales & Profit Dashboard", img: dashProfit, tools: ["Excel", "Power BI"], result: "Profit margin analysis per SKU", span: "lg:col-span-2", desc: "Analisa margin per produk, channel, dan region." },
  { title: "Executive KPI Dashboard", img: dashKpi, tools: ["Power BI", "DAX"], result: "30+ KPI dipantau real-time", span: "lg:col-span-3", desc: "Single source of truth untuk C-level meeting mingguan." },
  { title: "Expense Analytics", img: dashExpense, tools: ["SQL", "Tableau"], result: "Cost saving 15%", span: "lg:col-span-3", desc: "Identifikasi cost driver & rekomendasi efisiensi operasional." },
];

function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title={<>Bento grid <span className="text-gradient">project portfolio</span>.</>} subtitle="Pilihan project dashboard & analisa finansial untuk berbagai industri.">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 auto-rows-[minmax(180px,auto)] gap-4">
        {PROJECTS.map((p) => (
          <article key={p.title} className={`group relative overflow-hidden rounded-3xl glass neon-border ${p.span}`}>
            <img src={p.img} alt={p.title} loading="lazy" width={1280} height={800} className="absolute inset-0 h-full w-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-500" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(8,11,28,0.2) 0%, rgba(8,11,28,0.85) 70%, rgba(8,11,28,0.95) 100%)" }} />
            <div className="relative h-full p-5 sm:p-6 flex flex-col justify-end">
              <div className="flex flex-wrap gap-1.5 mb-3">
                {p.tools.map((t) => (
                  <span key={t} className="text-[10px] uppercase tracking-widest px-2 py-1 rounded-full glass border border-white/10 text-[color:var(--neon-cyan)]">{t}</span>
                ))}
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold leading-tight">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.desc}</p>
              <div className="mt-3 flex items-center justify-between">
                <p className="text-xs text-foreground/80">{p.result}</p>
                <ArrowUpRight className="h-5 w-5 text-[color:var(--neon-cyan)] group-hover:rotate-12 transition-transform" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

const DASHBOARDS = [
  { title: "Executive Dashboard", img: dashKpi },
  { title: "Budget Dashboard", img: dashBudget },
  { title: "Profit Dashboard", img: dashProfit },
  { title: "Expense Dashboard", img: dashExpense },
  { title: "Sales Dashboard", img: dashSales },
  { title: "Cash Flow Dashboard", img: dashCashflow },
];

function Dashboards() {
  return (
    <Section id="dashboards" eyebrow="Showcase" title={<>Dashboard <span className="text-gradient-2">gallery</span>.</>} subtitle="Cuplikan dashboard yang dibangun untuk berbagai tim — finance, operasional, dan eksekutif.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {DASHBOARDS.map((d) => (
          <figure key={d.title} className="group relative overflow-hidden rounded-2xl glass neon-border">
            <img src={d.img} alt={d.title} loading="lazy" width={1280} height={800} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500" />
            <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-background to-transparent">
              <div className="flex items-center justify-between">
                <span className="font-semibold">{d.title}</span>
                <ArrowUpRight className="h-4 w-4 text-[color:var(--neon-cyan)]" />
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

function KpiBanner() {
  return (
    <Section id="kpi" eyebrow="Live KPI" title={<>Snapshot performa <span className="text-gradient">FY 2025</span>.</>}>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Revenue", value: 120, suffix: " M", prefix: "Rp ", tint: "var(--gradient-primary)" },
          { label: "Expense", value: 87, suffix: " M", prefix: "Rp ", tint: "var(--gradient-secondary)" },
          { label: "Net Profit", value: 33, suffix: " M", prefix: "Rp ", tint: "var(--gradient-primary)" },
          { label: "Margin", value: 27, suffix: "%", tint: "var(--gradient-secondary)" },
        ].map((k) => (
          <div key={k.label} className="relative overflow-hidden rounded-2xl glass p-6">
            <div className="absolute -right-10 -bottom-10 h-32 w-32 rounded-full blur-3xl opacity-40" style={{ background: k.tint }} />
            <p className="text-xs uppercase tracking-widest text-muted-foreground">{k.label}</p>
            <p className="mt-2 text-3xl sm:text-4xl font-bold text-gradient">
              <Counter to={k.value} prefix={k.prefix} suffix={k.suffix} />
            </p>
            <div className="mt-4 flex items-center gap-1 text-xs text-[color:var(--neon-cyan)]">
              <TrendingUp className="h-3.5 w-3.5" /> +12.4% YoY
            </div>
          </div>
        ))}
      </div>

      {/* Project timeline */}
      <div className="mt-10 glass rounded-2xl p-6">
        <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Project Workflow</p>
        <ol className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {["Requirement", "Data Collection", "Cleaning", "Analysis", "Dashboard", "Presentation"].map((s, i) => (
            <li key={s} className="relative">
              <div className="glass rounded-xl p-4">
                <p className="text-xs text-muted-foreground">Step {i + 1}</p>
                <p className="font-semibold mt-1">{s}</p>
              </div>
              {i < 5 && <ArrowRight className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[color:var(--neon-cyan)]" />}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

const CERTS = [
  { t: "FMVA", o: "CFI" },
  { t: "Microsoft Excel Expert", o: "Microsoft" },
  { t: "Power BI Data Analyst (PL-300)", o: "Microsoft" },
  { t: "Google Data Analytics", o: "Google" },
  { t: "SAP Finance", o: "SAP" },
  { t: "Brevet Pajak A & B", o: "IAI" },
];

function Certs() {
  return (
    <Section id="certs" eyebrow="Certifications" title={<>Sertifikasi <span className="text-gradient">profesional</span>.</>}>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CERTS.map((c) => (
          <div key={c.t} className="glass rounded-2xl p-5 flex items-center gap-4 hover:-translate-y-0.5 transition-transform">
            <div className="h-11 w-11 rounded-xl inline-flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
              <Award className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="font-semibold">{c.t}</p>
              <p className="text-xs text-muted-foreground">{c.o}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" eyebrow="Education" title={<>Pendidikan formal.</>}>
      <div className="glass rounded-2xl p-6 sm:p-8 grid sm:grid-cols-[auto,1fr,auto] items-center gap-6">
        <div className="h-14 w-14 rounded-2xl inline-flex items-center justify-center" style={{ background: "var(--gradient-secondary)" }}>
          <GraduationCap className="h-7 w-7 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-semibold">S1 Akuntansi</h3>
          <p className="text-muted-foreground">Universitas XYZ · 2016 — 2020</p>
        </div>
        <div className="sm:text-right">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">IPK</p>
          <p className="text-2xl font-bold text-gradient">3.75 / 4.00</p>
        </div>
      </div>
    </Section>
  );
}

const TESTIMONIALS = [
  { q: "Sangat membantu menyusun budgeting perusahaan. Insight-nya tajam dan dashboardnya enak dibaca eksekutif.", n: "Rani Kusuma", r: "Finance Manager, PT ABC" },
  { q: "Forecasting model yang dibangun mengangkat akurasi planning kami dari 82% ke 97% dalam satu kuartal.", n: "Dimas Hartono", r: "CFO, PT XYZ" },
  { q: "Komunikatif, detail, dan paham bisnis — bukan sekedar tukang angka.", n: "Lina Maharani", r: "COO, Retail Group" },
];

function Testimonials() {
  return (
    <Section id="testimonials" eyebrow="Testimonials" title={<>Suara dari <span className="text-gradient-2">klien & kolega</span>.</>}>
      <div className="grid lg:grid-cols-3 gap-5">
        {TESTIMONIALS.map((t) => (
          <figure key={t.n} className="glass rounded-2xl p-6 relative">
            <Quote className="h-7 w-7 text-[color:var(--neon-purple)] opacity-60" />
            <blockquote className="mt-3 text-foreground/90 leading-relaxed">"{t.q}"</blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full inline-flex items-center justify-center font-bold" style={{ background: "var(--gradient-primary)" }}>{t.n[0]}</div>
              <div>
                <p className="font-semibold leading-tight">{t.n}</p>
                <p className="text-xs text-muted-foreground">{t.r}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

const POSTS = [
  { t: "Cara Membuat Budget Perusahaan dari Nol", c: "Budgeting", d: "Step-by-step membangun anggaran tahunan yang realistis." },
  { t: "Analisis Cash Flow untuk Decision Making", c: "Cash Flow", d: "Membaca pola arus kas & implikasinya terhadap strategi." },
  { t: "Forecasting Penjualan dengan Excel", c: "Forecasting", d: "Teknik moving average & regresi sederhana yang powerful." },
  { t: "Membangun Dashboard Power BI yang Efektif", c: "BI", d: "Prinsip layout, color, dan storytelling untuk eksekutif." },
  { t: "Memahami Financial Ratio untuk Manajer Non-Finance", c: "Fundamental", d: "ROE, ROA, current ratio — dijelaskan tanpa jargon." },
];

function Blog() {
  return (
    <Section id="blog" eyebrow="Insights" title={<>Tulisan & <span className="text-gradient">studi kasus</span>.</>}>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {POSTS.map((p) => (
          <a key={p.t} href="#" className="group glass rounded-2xl p-6 block hover:-translate-y-1 transition-transform">
            <span className="text-[10px] uppercase tracking-widest px-2 py-1 rounded-full glass text-[color:var(--neon-cyan)] border border-white/10">{p.c}</span>
            <h3 className="mt-4 text-lg font-semibold leading-snug group-hover:text-gradient">{p.t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
            <div className="mt-5 inline-flex items-center gap-2 text-sm text-[color:var(--neon-cyan)]">
              Read article <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}

function Languages_() {
  return (
    <Section id="languages" eyebrow="Languages">
      <div className="glass rounded-2xl p-6 flex flex-wrap items-center gap-8">
        <div className="flex items-center gap-3"><Languages className="h-5 w-5 text-[color:var(--neon-cyan)]" /><div><p className="font-semibold">Indonesia</p><p className="text-xs text-muted-foreground">Native</p></div></div>
        <div className="flex items-center gap-3"><Languages className="h-5 w-5 text-[color:var(--neon-pink)]" /><div><p className="font-semibold">English</p><p className="text-xs text-muted-foreground">Professional Working</p></div></div>
        <div className="flex items-center gap-3"><Code2 className="h-5 w-5 text-[color:var(--neon-purple)]" /><div><p className="font-semibold">SQL / DAX / Python</p><p className="text-xs text-muted-foreground">Daily use</p></div></div>
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title={<>Let's create something <span className="text-gradient-2">amazing</span>.</>} subtitle="Tertarik kolaborasi finance analysis, budgeting, atau membangun dashboard? Kirim pesan singkat — biasanya saya balas dalam 24 jam.">
      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 space-y-3">
          {[
            { icon: Mail, l: "Email", v: "hello@aryapratama.id", href: "mailto:hello@aryapratama.id" },
            { icon: MessageCircle, l: "WhatsApp", v: "+62 812 0000 0000", href: "#" },
            { icon: Linkedin, l: "LinkedIn", v: "linkedin.com/in/aryapratama", href: "#" },
            { icon: Github, l: "GitHub", v: "github.com/aryapratama", href: "#" },
            { icon: MapPin, l: "Lokasi", v: "Jakarta, Indonesia", href: "#" },
          ].map((c) => (
            <a key={c.l} href={c.href} className="glass rounded-2xl p-4 flex items-center gap-4 hover:-translate-y-0.5 transition-transform">
              <div className="h-11 w-11 rounded-xl inline-flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}><c.icon className="h-5 w-5 text-white" /></div>
              <div>
                <p className="text-xs text-muted-foreground">{c.l}</p>
                <p className="font-semibold">{c.v}</p>
              </div>
              <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground" />
            </a>
          ))}
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="lg:col-span-3 glass rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground">Nama</label>
              <input className="mt-1 w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm outline-none focus:border-[color:var(--neon-cyan)] focus:ring-2 focus:ring-[color:var(--neon-cyan)]/30" placeholder="Nama lengkap" />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground">Email</label>
              <input type="email" className="mt-1 w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm outline-none focus:border-[color:var(--neon-cyan)] focus:ring-2 focus:ring-[color:var(--neon-cyan)]/30" placeholder="you@email.com" />
            </div>
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground">Topik</label>
            <input className="mt-1 w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm outline-none focus:border-[color:var(--neon-cyan)] focus:ring-2 focus:ring-[color:var(--neon-cyan)]/30" placeholder="Budgeting, dashboard, atau lainnya" />
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground">Pesan</label>
            <textarea rows={5} className="mt-1 w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm outline-none focus:border-[color:var(--neon-cyan)] focus:ring-2 focus:ring-[color:var(--neon-cyan)]/30" placeholder="Ceritakan kebutuhan Anda..." />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <p className="text-xs text-muted-foreground inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[color:var(--neon-cyan)]" />Balasan dalam 24 jam</p>
            <button type="submit" className="btn-primary inline-flex items-center gap-2">Kirim Pesan <ArrowRight className="h-4 w-4" /></button>
          </div>
        </form>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-white/5 mt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: "var(--gradient-primary)" }}>
            <Sparkles className="h-4 w-4 text-white" />
          </span>
          <span className="font-semibold">Arya<span className="text-gradient-2">.fin</span></span>
        </div>
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Arya Pratama. All rights reserved.</p>
        <div className="flex items-center gap-3">
          <a href="#" aria-label="LinkedIn" className="inline-flex h-9 w-9 items-center justify-center rounded-xl glass hover:text-[color:var(--neon-cyan)]"><Linkedin className="h-4 w-4" /></a>
          <a href="#" aria-label="GitHub" className="inline-flex h-9 w-9 items-center justify-center rounded-xl glass hover:text-foreground"><Github className="h-4 w-4" /></a>
          <a href="mailto:hello@aryapratama.id" aria-label="Email" className="inline-flex h-9 w-9 items-center justify-center rounded-xl glass hover:text-[color:var(--neon-pink)]"><Mail className="h-4 w-4" /></a>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <About />
      <Achievements />
      <Experience />
      <Skills />
      <TechStack />
      <Projects />
      <Dashboards />
      <KpiBanner />
      <Certs />
      <Education />
      <Testimonials />
      <Blog />
      <Languages_ />
      <Contact />
      <Footer />
    </main>
  );
}
