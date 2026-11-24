"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, useMotionTemplate, useMotionValue } from "framer-motion";
import { 
  FaGithub, 
  FaLinkedin, 
  FaInstagram, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaCameraRetro 
} from "react-icons/fa";
import { 
  ExternalLink, 
  PlayCircle, 
  Code2, 
  BrainCircuit, 
  Terminal, 
  Briefcase, 
  ChevronRight, 
  X, 
  Database, 
  BookOpen, 
  Wrench, 
  Laptop, 
  Search, 
  Award, 
  CheckCircle2, 
  Calendar, 
  Building2, 
  Sparkles, 
  GraduationCap, 
  ArrowUpRight, 
  Layers, 
  Sliders, 
  Cpu, 
  Menu 
} from "lucide-react";
import { useState, useEffect } from "react";

// Reliable motion variants with safe fallback
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

export default function Home() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [currentTravelImage, setCurrentTravelImage] = useState(0);
  const [isAbstractExpanded, setIsAbstractExpanded] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCertCategory, setSelectedCertCategory] = useState<string>("all");

  const travelImages = [
    { src: "/travel5.jpg", title: "Golden Horizons", location: "Sylhet Valley", desc: "Vibrant mustard fields and rural serenity during sunrise." },
    { src: "/travel3.jpg", title: "Mountain Trails", location: "Bandarban Hills", desc: "Mist-covered ridge trails and dynamic natural topography." },
    { src: "/travel2.jpg", title: "Cultural Heritage", location: "Historic Sites", desc: "Timeless architectural monuments and historical storytelling." },
    { src: "/travel1.jpg", title: "Urban Perspectives", location: "City Architecture", desc: "Geometric angles, night lights, and modern urban rhythm." },
    { src: "/travel4.jpg", title: "Riverine Bangladesh", location: "Delta Estuary", desc: "Tranquil waterways and visual reflections at dusk." },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTravelImage(prev => (prev + 1) % travelImages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [travelImages.length]);

  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  // Cursor tracker for subtle glow
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // 9 Verified Professional Certifications
  const certifications = [
    {
      id: 1,
      title: "GenAI and Prompt Engineering",
      issuer: "Grameenphone Academy",
      date: "Sept 10, 2026",
      category: "ai",
      details: "In-depth generative AI model architectures, advanced zero/few-shot prompt design, LLM orchestration, and ethical alignment.",
      skills: ["Generative AI", "Prompt Engineering", "LLM Pipelines", "AI Ethics"],
      highlight: true
    },
    {
      id: 2,
      title: "Google Cloud Productivity: Docs, Forms, Sheets & Slides",
      issuer: "Udemy",
      date: "Sept 2, 2026",
      category: "cloud",
      details: "6.5 hours of professional enterprise cloud productivity, complex data modeling with Sheets, automated workflows, and executive reporting.",
      skills: ["Google Workspace", "Cloud Collaboration", "Spreadsheet Modeling", "Process Automation"],
      highlight: false
    },
    {
      id: 3,
      title: "Aspire Leaders Program",
      issuer: "Aspire Institute (Founded by Harvard Faculty)",
      date: "July 19, 2025",
      category: "leadership",
      details: "Global leadership development fellowship led by Harvard faculty. Mastered ethical leadership, cross-cultural team management, and systemic impact strategy.",
      skills: ["Executive Leadership", "Decision Making", "Social Impact", "Harvard Faculty Curriculum"],
      highlight: true
    },
    {
      id: 4,
      title: "Career Launchpad",
      issuer: "Grameenphone Academy",
      date: "June 16, 2025",
      category: "leadership",
      details: "Comprehensive strategic career planning, strengths discovery, professional mentorship roadmap, and technology industry readiness.",
      skills: ["Strategic Planning", "Career Roadmap", "Goal Execution"],
      highlight: false
    },
    {
      id: 5,
      title: "Aptitude Mastery",
      issuer: "Grameenphone Academy",
      date: "June 16, 2025",
      category: "analytical",
      details: "Advanced quantitative reasoning, structural logic formulation, algorithmic problem-solving methodologies, and analytical benchmarks.",
      skills: ["Logical Reasoning", "Quantitative Aptitude", "Problem Decomposition"],
      highlight: false
    },
    {
      id: 6,
      title: "Corporate Presentation",
      issuer: "Grameenphone Academy",
      date: "June 16, 2025",
      category: "communication",
      details: "Executive message structuring, visual data storytelling, narrative cohesion, and high-impact presentation delivery for technical stakeholders.",
      skills: ["Executive Presentations", "Data Storytelling", "Stakeholder Alignment"],
      highlight: false
    },
    {
      id: 7,
      title: "Effective Communication",
      issuer: "Grameenphone Academy",
      date: "June 16, 2025",
      category: "communication",
      details: "Cross-functional team coordination, structured negotiation, active listening, and executive interpersonal confidence.",
      skills: ["Interpersonal Communication", "Active Listening", "Workplace Diplomacy"],
      highlight: false
    },
    {
      id: 8,
      title: "CV Crafting (Smart CV)",
      issuer: "Grameenphone Academy",
      date: "June 16, 2025",
      category: "professional",
      details: "AI-friendly resume engineering, ATS optimization principles, metric-driven achievement framing, and professional portfolio signaling.",
      skills: ["ATS Optimization", "Technical Resume Design", "Portfolio Positioning"],
      highlight: false
    },
    {
      id: 9,
      title: "LinkedIn 101",
      issuer: "Grameenphone Academy",
      date: "June 16, 2025",
      category: "professional",
      details: "Technical personal branding, industry network architecture, engagement optimization, and thought leadership positioning for researchers.",
      skills: ["Personal Branding", "Professional Networking", "Content Strategy"],
      highlight: false
    }
  ];

  const filteredCerts = selectedCertCategory === "all" 
    ? certifications 
    : certifications.filter(c => c.category === selectedCertCategory || (selectedCertCategory === "highlight" && c.highlight));

  return (
    <div className="bg-[#050505] text-zinc-200 min-h-screen font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      
      {/* Custom Cursor Glow */}
      <motion.div
        className="hidden md:block pointer-events-none fixed inset-0 z-0 transition duration-300 mix-blend-screen opacity-40"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              rgba(34, 211, 238, 0.15),
              transparent 80%
            )
          `,
        }}
      />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-zinc-900/60 transition-all">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center text-white">
          <a href="#" className="flex items-center gap-2 group">
            <span className="text-2xl font-black tracking-tighter text-white group-hover:text-cyan-400 transition-colors">SAMIUN.</span>
            <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-widest text-zinc-500 border-l border-zinc-800 pl-2">AI/ML Major · NSU</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-bold tracking-widest uppercase text-zinc-400">
            <a href="#work" className="hover:text-cyan-400 transition-colors">Work</a>
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#research" className="hover:text-cyan-400 transition-colors">Research</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
            <a href="#certifications" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
              Certifications <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
            </a>
            <a href="#creative" className="hover:text-cyan-400 transition-colors">Creative</a>
            <a 
              href="/Samiun_Mahmud_Resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="px-4 py-2 border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/10 rounded-sm transition-all flex items-center gap-1.5"
            >
              Resume <ExternalLink size={13}/>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-3">
            <a 
              href="/Samiun_Mahmud_Resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-xs font-mono uppercase text-cyan-400 border border-cyan-500/30 px-3 py-1.5 rounded-sm"
            >
              Resume
            </a>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-400 hover:text-white"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-zinc-950 border-b border-zinc-800 px-6 py-6 space-y-4">
            <div className="flex flex-col gap-4 text-sm font-bold tracking-widest uppercase text-zinc-300">
              <a onClick={() => setMobileMenuOpen(false)} href="#work" className="hover:text-cyan-400 py-1">Work & Projects</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#about" className="hover:text-cyan-400 py-1">About Me</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#research" className="hover:text-cyan-400 py-1">Research & Publications</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#skills" className="hover:text-cyan-400 py-1">Core Competencies</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#certifications" className="hover:text-cyan-400 py-1">Certifications (9)</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#creative" className="hover:text-cyan-400 py-1">Beyond The Code</a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden z-10">
        <motion.div style={{ y, opacity }} className="absolute inset-0 z-0 flex items-center justify-center opacity-10 pointer-events-none">
          <h1 className="text-[16vw] font-black leading-none whitespace-nowrap text-zinc-800 select-none">
            AI ENGINEER
          </h1>
        </motion.div>
        
        <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-8">
              <div className="inline-flex items-center gap-3 px-3 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-500/30">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                <span className="text-cyan-300 font-mono tracking-widest uppercase text-xs font-semibold">
                  AI/ML Researcher · Full-Stack Developer
                </span>
              </div>
              
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[1.08] tracking-tighter text-white">
                Architecting <br/>
                <span className="text-zinc-500">Intelligent</span> <br/>
                Systems.
              </h1>
              
              <p className="text-lg md:text-xl text-zinc-400 font-light max-w-xl leading-relaxed">
                Undergraduate in Computer Science & Engineering at <strong className="text-white font-medium">North South University</strong>. 
                Bridging empirical data integrity, deep multimodal architectures, and robust production software.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-2">
                <a 
                  href="#work" 
                  className="px-8 py-4 bg-white text-black font-bold uppercase tracking-wider text-xs hover:bg-cyan-400 transition-colors shadow-lg shadow-white/5 flex items-center gap-2"
                >
                  Explore Work <ChevronRight size={16} />
                </a>
                <a 
                  href="/Samiun_Mahmud_Resume.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="px-8 py-4 border border-zinc-700 text-white font-bold uppercase tracking-wider text-xs hover:bg-zinc-800 transition-colors flex items-center gap-2"
                >
                  <Briefcase size={16} /> View Resume
                </a>
                <div className="flex gap-2 items-center pl-2">
                  <a href="mailto:samiunmahmud23@gmail.com" title="Email Samiun" className="p-3 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-full transition-all">
                    <FaEnvelope size={20}/>
                  </a>
                  <a href="https://github.com/samiunmahmud23" target="_blank" rel="noopener noreferrer" title="GitHub Profile" className="p-3 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-full transition-all">
                    <FaGithub size={20}/>
                  </a>
                  <a href="https://www.linkedin.com/in/samiun-mahmud-267388261/" target="_blank" rel="noopener noreferrer" title="LinkedIn Profile" className="p-3 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-full transition-all">
                    <FaLinkedin size={20}/>
                  </a>
                  <a href="https://www.instagram.com/samiun.mahmud/" target="_blank" rel="noopener noreferrer" title="Instagram Profile" className="p-3 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-full transition-all">
                    <FaInstagram size={20}/>
                  </a>
                </div>
              </div>

              {/* Quick Stat Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-zinc-800/80">
                <div className="p-3 bg-zinc-900/40 border border-zinc-800/60 rounded-sm">
                  <div className="text-2xl font-black text-white font-mono">1</div>
                  <div className="text-xs text-zinc-400">IEEE Accepted Paper</div>
                </div>
                <div className="p-3 bg-zinc-900/40 border border-zinc-800/60 rounded-sm">
                  <div className="text-2xl font-black text-white font-mono">5+</div>
                  <div className="text-xs text-zinc-400">End-to-End Systems</div>
                </div>
                <div className="p-3 bg-zinc-900/40 border border-zinc-800/60 rounded-sm">
                  <div className="text-2xl font-black text-cyan-400 font-mono">9</div>
                  <div className="text-xs text-zinc-400">Certifications</div>
                </div>
                <div className="p-3 bg-zinc-900/40 border border-zinc-800/60 rounded-sm">
                  <div className="text-2xl font-black text-white font-mono">21.6k+</div>
                  <div className="text-xs text-zinc-400">Hours Audited Data</div>
                </div>
              </div>
            </div>

            {/* Right Profile & Badge */}
            <div className="lg:col-span-5 relative">
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded-sm border border-zinc-800 group shadow-2xl">
                <Image 
                  src="/profile.jpg" 
                  alt="Md Samiun Mahmud - AI/ML Engineer & Researcher" 
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw" 
                  className="object-cover lg:grayscale lg:group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80"></div>
                
                {/* Floating pill badge */}
                <div className="absolute top-4 right-4 px-3 py-1.5 bg-black/70 backdrop-blur-md border border-cyan-500/30 rounded-full flex items-center gap-2 text-xs font-mono text-cyan-300">
                  <Sparkles size={13} className="text-cyan-400" /> NSU Researcher
                </div>
              </div>
              
              <div className="absolute -bottom-6 -left-6 p-5 bg-zinc-950 border-l-4 border-cyan-500 border border-zinc-800/80 shadow-2xl hidden sm:block max-w-[280px]">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 mb-1">
                  <GraduationCap size={16} className="text-cyan-400" /> Academic Base
                </div>
                <p className="text-sm font-bold text-white">North South University</p>
                <p className="text-xs text-zinc-500">Dept. of Computer Science & Engineering</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Selected Work Section */}
      <section id="work" className="py-28 relative z-10 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-400 mb-3">
                <FolderGit2Icon /> Production Software & Applied AI Systems
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter">
                Selected <span className="text-zinc-600">Work.</span>
              </h2>
            </div>
            <p className="text-zinc-400 max-w-md text-sm leading-relaxed">
              Real-world systems spanning autonomous marketing platforms, medical deep learning, embedded microcontrollers, and financial analytics.
            </p>
          </div>

          {/* Flagship Hero Project: MarketMind AI */}
          <div className="group relative grid lg:grid-cols-12 gap-0 border border-zinc-800 bg-zinc-900/40 rounded-sm overflow-hidden hover:border-cyan-500/50 transition-all mb-12 shadow-xl">
            <div className="lg:col-span-7 p-8 md:p-14 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 text-xs font-mono font-bold uppercase border border-cyan-500/20">
                  Featured Full-Stack AI SaaS
                </span>
                <span className="text-xs text-zinc-500 font-mono">Autonomous Marketing Agent</span>
              </div>
              
              <h3 className="text-3xl md:text-5xl font-black text-white mb-5 tracking-tight group-hover:text-cyan-300 transition-colors">
                MarketMind AI
              </h3>
              
              <p className="text-zinc-400 text-base md:text-lg mb-6 leading-relaxed">
                An autonomous AI marketing platform unifying multi-vector website auditing, real-time SEO intelligence, automated copy generation, and performance analytics into a single command dashboard.
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8 text-xs font-mono">
                <div className="p-2.5 bg-zinc-950/80 border border-zinc-800/80 rounded-sm">
                  <div className="text-zinc-500">Architecture</div>
                  <div className="text-white font-semibold">Next.js 14 App Router</div>
                </div>
                <div className="p-2.5 bg-zinc-950/80 border border-zinc-800/80 rounded-sm">
                  <div className="text-zinc-500">AI Engine</div>
                  <div className="text-cyan-400 font-semibold">Gemini / LLM APIs</div>
                </div>
                <div className="p-2.5 bg-zinc-950/80 border border-zinc-800/80 rounded-sm col-span-2 sm:col-span-1">
                  <div className="text-zinc-500">Data Store</div>
                  <div className="text-white font-semibold">Supabase & Prisma ORM</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                {["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "Supabase", "GenAI", "REST APIs"].map(t => (
                  <span key={t} className="px-2.5 py-1 bg-zinc-950 border border-zinc-800 text-[11px] text-zinc-400 uppercase tracking-wider font-mono">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => setIsDemoOpen(true)}
                  className="flex items-center gap-2.5 px-6 py-3 bg-white text-black font-bold uppercase tracking-wider text-xs hover:bg-cyan-400 transition-colors shadow-md"
                >
                  <PlayCircle size={16} /> Launch Live Demo
                </button>
                <a 
                  href="https://github.com/samiunmahmud23/MarketMind_AI" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-2.5 px-6 py-3 border border-zinc-700 text-white font-bold uppercase tracking-wider text-xs hover:bg-zinc-800 transition-colors"
                >
                  <FaGithub size={16} /> Source Code
                </a>
              </div>
            </div>

            {/* Interactive Simulated UI Dashboard */}
            <div className="lg:col-span-5 bg-gradient-to-br from-zinc-900 to-black p-8 flex items-center justify-center border-t lg:border-t-0 lg:border-l border-zinc-800 relative overflow-hidden min-h-[380px]">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808010_1px,transparent_1px),linear-gradient(to_bottom,#80808010_1px,transparent_1px)] bg-[size:20px_20px]"></div>
              
              <div className="relative w-full max-w-sm bg-zinc-950 border border-zinc-700/60 rounded-md p-5 shadow-2xl transform group-hover:scale-[1.02] transition-transform duration-500">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800 text-xs font-mono text-zinc-400">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
                  </div>
                  <span className="text-[10px] text-zinc-500">marketmind-core.sys</span>
                </div>

                <div className="space-y-3">
                  <div className="p-3 bg-zinc-900/90 border border-zinc-800 rounded-sm">
                    <div className="flex justify-between items-center text-xs mb-1.5">
                      <span className="text-zinc-300 font-semibold">SEO Audit Score</span>
                      <span className="text-cyan-400 font-mono font-bold">96 / 100</span>
                    </div>
                    <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                      <div className="w-[96%] h-full bg-cyan-400"></div>
                    </div>
                  </div>

                  <div className="p-3 bg-zinc-900/90 border border-zinc-800 rounded-sm">
                    <div className="text-xs text-zinc-300 font-semibold mb-2">Automated Keyword Generation</div>
                    <div className="flex flex-wrap gap-1.5">
                      {["High CTR", "Intent Matched", "Meta Tags", "Schema"].map(tag => (
                        <span key={tag} className="text-[10px] bg-cyan-950/70 text-cyan-300 border border-cyan-800/40 px-2 py-0.5 rounded-xs font-mono">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 bg-zinc-900/90 border border-zinc-800 rounded-sm flex items-center justify-between">
                    <div>
                      <div className="text-xs text-zinc-300 font-semibold">Autonomous Copy Agent</div>
                      <div className="text-[10px] text-zinc-500">Multi-Channel Socials & Blogs</div>
                    </div>
                    <span className="px-2 py-0.5 text-[10px] bg-green-500/10 text-green-400 border border-green-500/30 font-mono">Active</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Deep Systems & Engineering Projects Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            
            {/* Project 1: Chest X-Ray Vision-Language Model */}
            <div className="p-8 bg-zinc-900/50 border border-zinc-800 hover:border-cyan-500/40 transition-all rounded-sm flex flex-col justify-between group">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-sm text-cyan-400 group-hover:scale-110 transition-transform">
                    <BrainCircuit size={28} />
                  </div>
                  <span className="text-xs font-mono text-zinc-500 px-2.5 py-1 bg-zinc-950 border border-zinc-800/80">Deep Learning & CV</span>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                  Vision–Language Model for Chest X-Ray
                </h3>
                
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                  Designed a multimodal deep learning diagnostic pipeline aligning radiological chest scans with clinical diagnostic reports. Engineered with feature regularization to guarantee cross-institution generalization and mitigate dataset domain shift.
                </p>

                <div className="mb-6 p-3 bg-zinc-950/60 border border-zinc-800/60 rounded-sm text-xs font-mono text-zinc-400 space-y-1">
                  <div><strong className="text-zinc-300">Method:</strong> BioClinicalBERT + Vision Transformer Alignment</div>
                  <div><strong className="text-zinc-300">Target:</strong> Pathology classification & Report synthesis</div>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {["PyTorch", "Transformers", "Computer Vision", "Multimodal", "Python"].map(t => (
                    <span key={t} className="text-[11px] font-mono text-zinc-400 bg-zinc-950 px-2 py-1 border border-zinc-800">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="pt-4 border-t border-zinc-800/60 flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-500">Research Prototype</span>
                  <span className="text-cyan-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    View Architecture <ChevronRight size={14} />
                  </span>
                </div>
              </div>
            </div>

            {/* Project 2: Eid-ul-Adha Livestock Price Prediction */}
            <div className="p-8 bg-zinc-900/50 border border-zinc-800 hover:border-cyan-500/40 transition-all rounded-sm flex flex-col justify-between group">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-sm text-cyan-400 group-hover:scale-110 transition-transform">
                    <Database size={28} />
                  </div>
                  <span className="text-xs font-mono text-zinc-500 px-2.5 py-1 bg-zinc-950 border border-zinc-800/80">Applied Machine Learning</span>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                  Livestock Market Price Prediction Framework
                </h3>
                
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                  Engineered an end-to-end regression modeling suite for predicting volatile Eid-ul-Adha cattle prices. Implemented rigorous data cleaning, non-linear feature interactions, and ensemble algorithms to handle extreme seasonal market volatility.
                </p>

                <div className="mb-6 p-3 bg-zinc-950/60 border border-zinc-800/60 rounded-sm text-xs font-mono text-zinc-400 space-y-1">
                  <div><strong className="text-zinc-300">Models:</strong> LightGBM, XGBoost, Random Forest Regressors</div>
                  <div><strong className="text-zinc-300">Validation:</strong> 10-Fold Chronological Cross-Validation</div>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {["LightGBM", "XGBoost", "Scikit-Learn", "Feature Engineering", "Python"].map(t => (
                    <span key={t} className="text-[11px] font-mono text-zinc-400 bg-zinc-950 px-2 py-1 border border-zinc-800">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="pt-4 border-t border-zinc-800/60 flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-500">Socio-Economic AI</span>
                  <span className="text-cyan-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    View Benchmark <ChevronRight size={14} />
                  </span>
                </div>
              </div>
            </div>

            {/* Project 3: Automated Plant Watering System */}
            <div className="p-8 bg-zinc-900/50 border border-zinc-800 hover:border-cyan-500/40 transition-all rounded-sm flex flex-col justify-between group">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-sm text-cyan-400 group-hover:scale-110 transition-transform">
                    <Cpu size={28} />
                  </div>
                  <span className="text-xs font-mono text-zinc-500 px-2.5 py-1 bg-zinc-950 border border-zinc-800/80">Embedded Hardware & IoT</span>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                  Autonomous Plant Irrigation & Telemetry
                </h3>
                
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                  Microcontroller-driven embedded system utilizing capacitive soil moisture sensors and ambient temperature feedback to drive automated water pump actuation. Features automated threshold triggers and fail-safe hardware watchdog routines.
                </p>

                <div className="mb-6 p-3 bg-zinc-950/60 border border-zinc-800/60 rounded-sm text-xs font-mono text-zinc-400 space-y-1">
                  <div><strong className="text-zinc-300">Hardware:</strong> STM32 Microcontroller, ADC Sensors, PWM Relays</div>
                  <div><strong className="text-zinc-300">Impact:</strong> Autonomous soil moisture regulation with 0% overflow</div>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {["Embedded C++", "STM32", "NI Multisim", "Microcontrollers", "IoT"].map(t => (
                    <span key={t} className="text-[11px] font-mono text-zinc-400 bg-zinc-950 px-2 py-1 border border-zinc-800">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="pt-4 border-t border-zinc-800/60 flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-500">Hardware Prototype</span>
                  <span className="text-cyan-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Circuit Specs <ChevronRight size={14} />
                  </span>
                </div>
              </div>
            </div>

            {/* Project 4: Advanced Expense Tracker */}
            <div className="p-8 bg-zinc-900/50 border border-zinc-800 hover:border-cyan-500/40 transition-all rounded-sm flex flex-col justify-between group">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-sm text-cyan-400 group-hover:scale-110 transition-transform">
                    <Terminal size={28} />
                  </div>
                  <span className="text-xs font-mono text-zinc-500 px-2.5 py-1 bg-zinc-950 border border-zinc-800/80">Software Engineering</span>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                  Multi-Account Financial Analytics Suite
                </h3>
                
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                  Comprehensive financial analytics engine featuring inventory tracking, expense categorization, and algorithmic budget forecasting. Generates automated balance reconciliations and dynamic data visualizations.
                </p>

                <div className="mb-6 p-3 bg-zinc-950/60 border border-zinc-800/60 rounded-sm text-xs font-mono text-zinc-400 space-y-1">
                  <div><strong className="text-zinc-300">Capabilities:</strong> Double-entry ledger, dynamic trends, PDF export</div>
                  <div><strong className="text-zinc-300">Stack:</strong> Python core, SQL database, Power BI integrations</div>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {["Python", "SQL", "Power BI", "Data Analytics", "Financial Modeling"].map(t => (
                    <span key={t} className="text-[11px] font-mono text-zinc-400 bg-zinc-950 px-2 py-1 border border-zinc-800">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="pt-4 border-t border-zinc-800/60 flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-500">Analytics Tool</span>
                  <span className="text-cyan-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Explore Details <ChevronRight size={14} />
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* About Section - Thorough & Executive */}
      <section id="about" className="py-28 relative z-10 bg-[#050505] border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Narrative Column */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-400 mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span> Academic & Technical Profile
                </div>
                <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter">
                  About <span className="text-zinc-600">Me.</span>
                </h2>
              </div>

              <div className="space-y-6 text-zinc-300 font-light text-base md:text-lg leading-relaxed">
                <p>
                  I am an undergraduate Computer Science and Engineering student and active Research Assistant at <strong className="text-white font-medium">North South University (NSU)</strong>. My work centers on solving complex computational problems where mathematical rigor meets high-consequence real-world deployment.
                </p>
                <p>
                  My primary research focus lies in <strong className="text-cyan-300 font-medium">multimodal machine learning</strong> and <strong className="text-cyan-300 font-medium">data provenance integrity</strong>. In an era dominated by oversized models trained on unverifiable data, my published research demonstrates that methodical data auditing and robust statistical testing (like Diebold–Mariano significance benchmarks) frequently outperform complex, uncalibrated architectures.
                </p>
                <p>
                  Beyond algorithmic modeling, I am an end-to-end full-stack engineer. I build complete products—from relational database architecture and Next.js applications to embedded microcontroller firmware in C++. Whether auditing 21,600+ hours of meteorological datasets or color-grading 4K cinema footage, I bring relentless attention to detail and structural clarity.
                </p>
              </div>

              {/* 3 Core Engineering Pillars */}
              <div className="grid sm:grid-cols-3 gap-4 pt-4">
                <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-sm">
                  <div className="text-cyan-400 font-mono text-xs mb-1 uppercase tracking-wider">01 · Provenance</div>
                  <h4 className="text-white font-bold text-sm mb-1">Data Integrity First</h4>
                  <p className="text-zinc-400 text-xs leading-relaxed">Auditing and sanitizing inputs before a single gradient descent step runs.</p>
                </div>
                <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-sm">
                  <div className="text-cyan-400 font-mono text-xs mb-1 uppercase tracking-wider">02 · Full Stack</div>
                  <h4 className="text-white font-bold text-sm mb-1">Production Delivery</h4>
                  <p className="text-zinc-400 text-xs leading-relaxed">Modern TypeScript, Next.js, and cloud backends built for real users.</p>
                </div>
                <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-sm">
                  <div className="text-cyan-400 font-mono text-xs mb-1 uppercase tracking-wider">03 · Hardware</div>
                  <h4 className="text-white font-bold text-sm mb-1">Physical World</h4>
                  <p className="text-zinc-400 text-xs leading-relaxed">Embedded C++, STM32 telemetry, and physical sensor integration.</p>
                </div>
              </div>
            </div>

            {/* Right Education & Credentials Column */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Education Card */}
              <div className="p-6 md:p-8 bg-zinc-950 border border-zinc-800 rounded-sm relative overflow-hidden">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-cyan-950/60 border border-cyan-800/40 text-cyan-400 rounded-sm">
                    <GraduationCap size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Academic Education</h3>
                    <p className="text-xs font-mono text-zinc-400">Formal University Degree</p>
                  </div>
                </div>

                <div className="space-y-4 border-l-2 border-cyan-500/40 pl-4 py-1">
                  <div>
                    <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">Undergraduate Degree</span>
                    <h4 className="text-lg font-bold text-white">B.Sc. in Computer Science & Engineering</h4>
                    <p className="text-sm text-zinc-300">North South University (NSU)</p>
                    <p className="text-xs text-zinc-500 font-mono mt-0.5">Dhaka, Bangladesh · In Progress</p>
                  </div>
                  
                  <div className="pt-2">
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-2">Core Academic Focus:</span>
                    <div className="flex flex-wrap gap-1.5 text-xs font-mono">
                      {["Algorithms & Data Structures", "Machine Learning", "Artificial Intelligence", "Database Systems", "Microprocessors", "Computational Statistics"].map(course => (
                        <span key={course} className="px-2 py-0.5 bg-zinc-900 text-zinc-400 border border-zinc-800 rounded-xs text-[11px]">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Research Assistantship Card */}
              <div className="p-6 md:p-8 bg-zinc-950 border border-zinc-800 rounded-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-zinc-900 text-cyan-400 rounded-sm border border-zinc-800">
                    <BookOpen size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Research Assistant</h3>
                    <p className="text-xs font-mono text-zinc-400">Air Quality & Applied Machine Learning</p>
                  </div>
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Conducted extensive research in multimodal weather data fusion, dataset provenance verification, and machine learning skill evaluation. Authored peer-reviewed findings accepted at IEEE CSDE 2026.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section id="research" className="py-24 relative z-10 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12">
            
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-400">
                <BookOpen size={16} /> Academic Contributions
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter">
                Research & <br/><span className="text-zinc-600">Publications.</span>
              </h2>
              <div className="w-12 h-1 bg-cyan-500"></div>
              <p className="text-zinc-400 text-sm leading-relaxed pt-2">
                Advancing computational verification, eliminating dataset contamination, and benchmarking neural architectures against rigorous baselines.
              </p>
            </div>
            
            <div className="lg:col-span-8 space-y-6">
              <div className="group p-8 md:p-10 bg-zinc-900/60 border border-zinc-800 hover:border-cyan-500/40 transition-colors relative overflow-hidden rounded-sm shadow-xl">
                <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
                  <BookOpen size={160} />
                </div>
                
                <div className="relative z-10">
                  <div className="flex flex-wrap items-center gap-3 mb-5">
                    <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 text-xs font-mono font-bold tracking-widest uppercase border border-cyan-500/30">
                      IEEE CSDE 2026
                    </span>
                    <span className="px-3 py-1 bg-zinc-950 text-zinc-400 text-xs font-mono uppercase border border-zinc-800">
                      Conference Paper · Accepted
                    </span>
                    <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 size={13} /> Peer Reviewed
                    </span>
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight group-hover:text-cyan-300 transition-colors">
                    Air Quality Forecasting for Dhaka: Data Integrity over Model Complexity
                  </h3>
                  
                  <div className="text-xs font-mono text-zinc-400 mb-6">
                    <strong className="text-zinc-300">Author:</strong> Md Samiun Mahmud · Accepted for publication in IEEE CSDE Proceedings (2026)
                  </div>

                  <p className="text-zinc-300 leading-relaxed text-sm md:text-base mb-6">
                    Developed a multimodal AQI forecasting system for Dhaka fusing four free data modalities: ground pollutants, ERA5 NWP forecasts, aerosol optical depth, and human-activity telemetry. Uncovered that a widely cited 26-year historical dataset had unverifiable source records before 2022, causing −1.70 persistence skill degradation. Proved LightGBM (RMSE 13.92) significantly beats cross-attention Transformers (RMSE 18.27).
                  </p>
                  
                  {/* Expandable Formal Abstract Accordion */}
                  {isAbstractExpanded && (
                    <div className="mt-4 p-5 bg-zinc-950 border border-zinc-800 rounded-sm text-zinc-400 text-xs md:text-sm text-justify leading-relaxed space-y-3">
                      <p>
                        <strong className="text-white">Full Formal Abstract:</strong> Hourly air-quality forecasts for Dhaka, among the world’s most polluted megacities, remain dominated by single modality baselines, while multimodal architectures are rarely evaluated against strong baselines, significance tests, or integrity audits. We develop, audit, and deploy a multimodal system fusing four free modalities: CAMS-derived ground pollutants, ERA5 meteorology with an NWP forecast leg, CAMS assimilated aerosol optical depth, and a documented human-activity record.
                      </p>
                      <p>
                        Four major findings emerge: <strong>First</strong>, a two-check provenance audit shows that a widely circulated 26-year hourly Dhaka AQI dataset is unsupported by its identified source archive before August 2022, and training on that portion causes severe degradation in forecast skill: with features and model held fixed, skill relative to persistence degrades from positive 0.46 to negative 1.70 (RMSE 13.92 versus 32.77). <strong>Second</strong>, perfect-prognosis forecast-weather features valid at the target time are the largest single source of skill at the 24-hour horizon, raising skill from positive 0.31 to positive 0.46. <strong>Third</strong>, on roughly 21,600 real training hours, LightGBM (RMSE 13.92) significantly outperforms a cross-attention Transformer fusion network (RMSE 18.27; Diebold–Mariano p &lt; 0.001) in this single-seed experiment. <strong>Fourth</strong>, an operational forecaster with dedicated per-horizon models retains positive skill through the 72-hour horizon on the present test window.
                      </p>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-5 mt-6 pt-6 border-t border-zinc-800/80 items-center justify-between">
                    <button 
                      onClick={() => setIsAbstractExpanded(!isAbstractExpanded)}
                      className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      {isAbstractExpanded ? "Collapse Abstract" : "Read Full Academic Abstract"} 
                      <ChevronRight size={15} className={`transform transition-transform ${isAbstractExpanded ? "rotate-90" : ""}`} />
                    </button>
                    <span className="text-xs font-mono text-zinc-500 flex items-center gap-1.5">
                      <CheckCircle2 size={14} className="text-cyan-500" /> IEEE Proceedings (In Press)
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Core Competencies (Skills Bento Grid) */}
      <section id="skills" className="py-24 relative z-10 bg-[#050505] border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-400 mb-3">
              <Sliders size={16} /> Technical Proficiency & Tooling
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4">
              Core <span className="text-zinc-600">Competencies.</span>
            </h2>
            <div className="w-12 h-1 bg-cyan-500 mb-4"></div>
            <p className="text-zinc-400 max-w-2xl text-sm">
              Comprehensive technical toolkit across high-performance programming, advanced machine learning algorithms, empirical research methods, and hardware engineering.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-6">
            {[
              {
                title: "Programming",
                subtitle: "Core Languages & Scripting",
                icon: <Code2 size={24} className="text-cyan-400 mb-4" />,
                skills: ["Python", "C", "C++", "Java", "TypeScript", "SQL"],
                colSpan: "lg:col-span-2"
              },
              {
                title: "AI & Machine Learning",
                subtitle: "Predictive & Deep Models",
                icon: <BrainCircuit size={24} className="text-cyan-400 mb-4" />,
                skills: [
                  "Machine Learning", 
                  "Deep Learning", 
                  "Multimodal Modeling", 
                  "LightGBM", 
                  "XGBoost", 
                  "LSTM", 
                  "Transformers", 
                  "SHAP", 
                  "Diebold–Mariano Testing", 
                  "PyTorch", 
                  "Scikit-Learn"
                ],
                colSpan: "lg:col-span-2"
              },
              {
                title: "Research Methods",
                subtitle: "Verification & Benchmarks",
                icon: <Search size={24} className="text-cyan-400 mb-4" />,
                skills: [
                  "Data Provenance Auditing", 
                  "Perfect-Prognosis Feature Engineering", 
                  "Chronological Evaluation", 
                  "Statistical Significance Testing", 
                  "Ablation Studies", 
                  "Error Metric Analysis"
                ],
                colSpan: "lg:col-span-2"
              },
              {
                title: "Engineering & Hardware Tools",
                subtitle: "Simulation, Modeling & Microcontrollers",
                icon: <Wrench size={24} className="text-cyan-400 mb-4" />,
                skills: [
                  "COMSOL Multiphysics", 
                  "Power BI", 
                  "AutoCAD", 
                  "NI Multisim", 
                  "Logisim", 
                  "STM32 Firmware", 
                  "Git & GitHub"
                ],
                colSpan: "lg:col-span-3"
              },
              {
                title: "Productivity & Creative Stack",
                subtitle: "Enterprise Suite & Media Editing",
                icon: <Laptop size={24} className="text-cyan-400 mb-4" />,
                skills: [
                  "Google Workspace", 
                  "MS Office", 
                  "DaVinci Resolve", 
                  "Adobe Photoshop", 
                  "CapCut", 
                  "Figma", 
                  "Prompt Engineering"
                ],
                colSpan: "lg:col-span-3"
              }
            ].map((category, idx) => (
              <div 
                key={idx} 
                className={`p-7 bg-zinc-900/40 border border-zinc-800 hover:border-cyan-500/30 transition-all rounded-sm flex flex-col justify-between ${category.colSpan}`}
              >
                <div>
                  <div className="flex justify-between items-start">
                    {category.icon}
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">{category.subtitle}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-4">{category.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map(skill => (
                      <span 
                        key={skill} 
                        className={`px-3 py-1.5 border text-xs font-mono rounded-xs transition-colors ${
                          ["LightGBM", "XGBoost", "LSTM", "Transformers", "SHAP", "Diebold–Mariano Testing"].includes(skill)
                            ? "bg-cyan-950/40 border-cyan-500/40 text-cyan-300 font-semibold"
                            : "bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700"
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Credentials Section (NEW - ALL 9 CERTIFICATIONS) */}
      <section id="certifications" className="py-28 relative z-10 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-400 mb-3">
                <Award size={16} /> Verified Credentials & Professional Programs
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter">
                Certifications. <span className="text-zinc-600">(9 Verified)</span>
              </h2>
            </div>
            
            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              {[
                { id: "all", label: "All (9)" },
                { id: "highlight", label: "Featured" },
                { id: "ai", label: "GenAI & Tech" },
                { id: "leadership", label: "Leadership" },
                { id: "communication", label: "Communication" }
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => setSelectedCertCategory(f.id)}
                  className={`px-3 py-1.5 rounded-sm border transition-all ${
                    selectedCertCategory === f.id 
                      ? "bg-cyan-500 text-black font-bold border-cyan-400" 
                      : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCerts.map((cert) => (
              <div 
                key={cert.id}
                className={`p-7 bg-zinc-900/40 border rounded-sm transition-all flex flex-col justify-between group hover:-translate-y-1 ${
                  cert.highlight 
                    ? "border-cyan-500/40 bg-gradient-to-b from-cyan-950/20 to-zinc-900/40" 
                    : "border-zinc-800 hover:border-zinc-700"
                }`}
              >
                <div>
                  <div className="flex justify-between items-start gap-2 mb-4">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold flex items-center gap-1.5">
                      <Building2 size={13} /> {cert.issuer}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-500 flex items-center gap-1 shrink-0">
                      <Calendar size={12} /> {cert.date}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors leading-snug">
                    {cert.title}
                  </h3>

                  <p className="text-zinc-400 text-xs leading-relaxed mb-6">
                    {cert.details}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {cert.skills.map(s => (
                      <span key={s} className="text-[10px] font-mono text-zinc-400 bg-zinc-950 px-2 py-0.5 border border-zinc-800/80 rounded-xs">
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-zinc-800/70 flex items-center justify-between text-xs font-mono">
                    <span className="text-zinc-500 flex items-center gap-1">
                      <CheckCircle2 size={12} className="text-cyan-400" /> Verified Credential
                    </span>
                    <span className="text-zinc-400 text-[11px]">#{cert.id}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Beyond The Code / Creative & Travel Section */}
      <section id="creative" className="py-28 relative z-10 bg-[#050505] border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Narrative */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-400 mb-3">
                  <FaCameraRetro size={14} /> Visual Storytelling & Global Perspective
                </div>
                <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter">
                  Beyond <br/><span className="text-zinc-600">The Code.</span>
                </h2>
              </div>

              <div className="space-y-6 text-base md:text-lg text-zinc-300 font-light leading-relaxed">
                <p>
                  High-performance models require deep domain empathy. As an avid <strong className="text-white font-medium">World Traveler</strong>, immersing myself in varied geographies and cultures shifts my perspective from abstract equations to systems that genuinely improve human lives.
                </p>
                <p>
                  I document this reality through <strong className="text-white font-medium">Cinematography</strong>. Using <strong className="text-cyan-400 font-mono">DaVinci Resolve</strong> for dynamic color grading and <strong className="text-cyan-400 font-mono">CapCut</strong> for rhythmic narrative pacing, I treat visual composition with the exact same precision I bring to architecting deep neural networks.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-sm">
                  <div className="flex items-center gap-2 text-white font-bold text-sm mb-1">
                    <FaMapMarkerAlt className="text-cyan-400" /> Wanderlust & Fieldwork
                  </div>
                  <p className="text-xs text-zinc-400">Observing environmental conditions & real-world human telemetry.</p>
                </div>
                <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-sm">
                  <div className="flex items-center gap-2 text-white font-bold text-sm mb-1">
                    <FaCameraRetro className="text-cyan-400" /> Color Grading & Editing
                  </div>
                  <p className="text-xs text-zinc-400">DaVinci Resolve color science, composition, and visual impact.</p>
                </div>
              </div>

              {/* Photo Thumbnails Selector */}
              <div className="pt-4 border-t border-zinc-900">
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block mb-3">Explore Gallery Frames:</span>
                <div className="flex gap-2">
                  {travelImages.map((img, idx) => (
                    <button
                      key={img.src}
                      onClick={() => setCurrentTravelImage(idx)}
                      className={`relative w-14 h-14 rounded-sm overflow-hidden border-2 transition-all ${
                        currentTravelImage === idx ? "border-cyan-400 scale-105" : "border-zinc-800 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <Image 
                        src={img.src} 
                        alt={img.title} 
                        fill 
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Interactive Slideshow Viewport */}
            <div className="lg:col-span-6">
              <div className="relative h-[560px] w-full overflow-hidden border border-zinc-800 rounded-sm group shadow-2xl bg-zinc-950">
                {travelImages.map((img, index) => (
                  <div 
                    key={img.src}
                    className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ${
                      currentTravelImage === index ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
                    }`}
                    style={{ backgroundImage: `url('${img.src}')` }}
                  />
                ))}
                
                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent"></div>
                
                {/* Active Caption Details */}
                <div className="absolute bottom-8 left-8 right-8 z-20">
                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-widest">
                        <FaMapMarkerAlt size={12} /> {travelImages[currentTravelImage].location}
                      </div>
                      <h4 className="text-2xl font-black text-white uppercase tracking-wider">
                        {travelImages[currentTravelImage].title}
                      </h4>
                      <p className="text-xs text-zinc-300 max-w-sm">
                        {travelImages[currentTravelImage].desc}
                      </p>
                    </div>

                    {/* Dot Indicators */}
                    <div className="flex gap-1.5 shrink-0 pl-4">
                      {travelImages.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setCurrentTravelImage(i)}
                          aria-label={`Go to image ${i + 1}`}
                          className={`w-2.5 h-2.5 rounded-full transition-all ${
                            currentTravelImage === i ? 'bg-cyan-400 w-6' : 'bg-zinc-700 hover:bg-zinc-500'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Top Badge */}
                <div className="absolute top-6 left-6 z-20 px-3 py-1 bg-black/60 backdrop-blur-md border border-zinc-700/80 rounded-full text-xs font-mono text-zinc-300 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                  Wanderlust · Frame {currentTravelImage + 1} of {travelImages.length}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-zinc-900 bg-black relative z-10 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-4">Get In Touch & Collaborate</div>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black text-white mb-8 tracking-tighter">
            SAMIUN MAHMUD
          </h2>
          
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <a 
              href="mailto:samiunmahmud23@gmail.com" 
              className="px-6 py-3 bg-zinc-900 border border-zinc-800 hover:border-cyan-500/40 text-zinc-300 hover:text-white rounded-sm text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2"
            >
              <FaEnvelope /> samiunmahmud23@gmail.com
            </a>
            <a 
              href="https://www.linkedin.com/in/samiun-mahmud-267388261/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="px-6 py-3 bg-zinc-900 border border-zinc-800 hover:border-cyan-500/40 text-zinc-300 hover:text-white rounded-sm text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2"
            >
              <FaLinkedin /> LinkedIn Profile
            </a>
            <a 
              href="https://github.com/samiunmahmud23" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="px-6 py-3 bg-zinc-900 border border-zinc-800 hover:border-cyan-500/40 text-zinc-300 hover:text-white rounded-sm text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2"
            >
              <FaGithub /> GitHub Repos
            </a>
            <a 
              href="https://www.instagram.com/samiun.mahmud/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="px-6 py-3 bg-zinc-900 border border-zinc-800 hover:border-cyan-500/40 text-zinc-300 hover:text-white rounded-sm text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2"
            >
              <FaInstagram /> Instagram
            </a>
          </div>

          <p className="text-zinc-600 text-xs font-mono">
            &copy; {new Date().getFullYear()} Md Samiun Mahmud. Built with Next.js, TypeScript & Tailwind CSS. Hosted on Vercel.
          </p>
        </div>
      </footer>

      {/* Interactive Demo Modal */}
      {isDemoOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="relative w-full max-w-6xl h-full max-h-[88vh] bg-zinc-950 border border-zinc-800 flex flex-col rounded-sm overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-zinc-800 bg-black">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">Live Interactive Preview</span>
                <span className="text-sm font-bold text-white hidden sm:inline-block">MarketMind AI</span>
              </div>
              <button 
                onClick={() => setIsDemoOpen(false)}
                className="p-1.5 text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 rounded-sm transition-colors"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 w-full bg-zinc-900 relative">
              <iframe 
                src="https://market-mind-ai-sigma.vercel.app/" 
                className="absolute inset-0 w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title="MarketMind AI Live Demo"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// Icon helper
function FolderGit2Icon() {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="14" 
      height="14" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className="lucide lucide-folder-git-2 inline-block mr-1 text-cyan-400"
    >
      <path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2"></path>
      <circle cx="13" cy="12" r="2"></circle>
      <path d="m18 19-3.8-3.8"></path>
      <circle cx="20" cy="21" r="2"></circle>
    </svg>
  );
}
