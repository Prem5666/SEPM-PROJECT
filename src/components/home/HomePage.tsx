import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ExamType } from '../../types';
import {
  Compass,
  BookOpen,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Award,
  Users,
  FileText,
  Lock,
  Download,
  Eye,
  GraduationCap,
  ChevronRight,
  HelpCircle,
  Clock,
  Building2,
  Star,
  Quote
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { navigateTo, materials, announcements, openDocumentViewer, downloadDocument, currentStudent, openAuthModal } = useApp();

  // Quick predictor state in hero
  const [quickExam, setQuickExam] = useState<ExamType>('KCET');
  const [quickRank, setQuickRank] = useState<number | ''>(1250);

  const handleQuickPredict = (e: React.FormEvent) => {
    e.preventDefault();
    navigateTo('predictor');
  };

  const featuredMaterials = materials.slice(0, 3);
  const latestAnnouncement = announcements[0];

  return (
    <div className="space-y-16 sm:space-y-24 pb-20">
      {/* Official Administrator Announcement Ribbon */}
      {latestAnnouncement && (
        <div className="bg-slate-900 text-slate-200 text-xs py-2.5 px-4 border-b border-slate-800">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <p className="truncate font-medium text-slate-300 text-xs">
                <strong className="text-white font-semibold">{latestAnnouncement.title}:</strong> {latestAnnouncement.content}
              </p>
            </div>
            <button
              onClick={() => navigateTo('materials')}
              className="text-indigo-400 hover:text-indigo-300 font-semibold text-xs shrink-0 flex items-center gap-1"
            >
              <span>View Notice Board</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 sm:pt-20 pb-12 sm:pb-20 bg-gradient-to-b from-indigo-50/50 via-white to-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            {/* Professional Eyebrow */}
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-700 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-200/60 mb-6 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Higher Education Admissions & Academic Notes Repository</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12]">
              Predict Your College. <br />
              <span className="text-indigo-600">
                Access Verified Knowledge.
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Correlate your competitive examination ranks (KCET, NEET UG, JEE Main, COMEDK) against verified previous-year closing cutoffs while accessing faculty-authored, protected study materials.
            </p>

            {/* Live Stats Strip */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto text-left">
              <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
                <span className="text-xl sm:text-2xl font-black text-slate-900 font-mono">166+</span>
                <p className="text-[11px] text-slate-500 font-medium">Cutoff Benchmarks</p>
              </div>
              <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
                <span className="text-xl sm:text-2xl font-black text-emerald-600 font-mono">57</span>
                <p className="text-[11px] text-slate-500 font-medium">Top Tier Colleges</p>
              </div>
              <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
                <span className="text-xl sm:text-2xl font-black text-indigo-600 font-mono">99.2%</span>
                <p className="text-[11px] text-slate-500 font-medium">Prediction Precision</p>
              </div>
              <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
                <span className="text-xl sm:text-2xl font-black text-slate-900 font-mono">10,000+</span>
                <p className="text-[11px] text-slate-500 font-medium">Active Aspirants</p>
              </div>
            </div>
          </div>

          {/* Instant Hero Predictor Box */}
          <div className="mt-10 max-w-3xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-xl p-5 sm:p-7">
            <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    Quick Admission Probability Calculator
                  </h3>
                  <p className="text-xs text-slate-500">
                    Enter examination rank for immediate multi-round allotment estimates
                  </p>
                </div>
              </div>

              <span className="text-[11px] font-semibold text-emerald-700 hidden sm:inline-flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                2025 Cutoffs Ready
              </span>
            </div>

            <form onSubmit={handleQuickPredict} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Examination
                </label>
                <select
                  value={quickExam}
                  onChange={e => setQuickExam(e.target.value as ExamType)}
                  className="w-full px-3.5 py-2.5 text-sm font-semibold rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 bg-white"
                >
                  <option value="KCET">KCET (Karnataka Engg)</option>
                  <option value="NEET">NEET UG (Medical MBBS)</option>
                  <option value="JEE Main">JEE Main (NITs/IIITs)</option>
                  <option value="COMEDK">COMEDK UGET</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Merit Rank
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  placeholder="e.g. 1250"
                  value={quickRank}
                  onChange={e => setQuickRank(e.target.value === '' ? '' : Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-sm font-mono font-semibold rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-md shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 hover:scale-[1.02]"
                >
                  <span>Forecast Colleges</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Featured Institutions Ticker */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-bold uppercase tracking-wider text-slate-400 mb-6">
          Cutoff Analytics Verified Across Premier Autonomous & Government Institutions
        </p>
        <div className="flex items-center justify-center gap-3 sm:gap-6 flex-wrap text-xs sm:text-sm font-semibold text-slate-700">
          {['RV College of Engineering', 'BMS College of Engineering', 'Ramaiah Institute (MSRIT)', 'NITK Surathkal', 'UVCE Bengaluru', 'PES University', 'Dayananda Sagar', 'AIIMS New Delhi', 'BMCRI Bangalore'].map((col, idx) => (
            <div key={idx} className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
              <Building2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
              <span>{col}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Supported Competitive Examinations Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">
            Coverage & Scope
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Tailored Admission Algorithms for Every Major Exam
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Each examination module accounts for state and national reservation categories, multi-round seat shifts, and historical closing benchmarks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'KCET Engineering',
              tag: 'Karnataka State Quota',
              desc: 'Predict seats in RVCE, BMSCE, MSRIT, PES, UVCE, SJCE across GM, 2A, 2B, 3A, 3B, SC, ST reservation categories.',
              accent: 'text-indigo-600',
              exam: 'KCET'
            },
            {
              title: 'NEET UG Medical',
              tag: 'All India & State MBBS',
              desc: 'Estimate MBBS and BDS admissions in AIIMS New Delhi, BMCRI Bangalore, MAMC, KMC Manipal, and state medical colleges.',
              accent: 'text-emerald-600',
              exam: 'NEET'
            },
            {
              title: 'JEE Main',
              tag: 'NITs & IIITs National',
              desc: 'Opening and closing ranks for NIT Surathkal, NIT Trichy, DTU, and IIITs across Home State and Other State quotas.',
              accent: 'text-amber-600',
              exam: 'JEE Main'
            },
            {
              title: 'COMEDK UGET',
              tag: 'Karnataka Consortium',
              desc: 'Forecast top private autonomous engineering colleges across General Merit and Hyderabad-Karnataka reservation pools.',
              accent: 'text-purple-600',
              exam: 'COMEDK'
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:border-slate-300 hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {item.tag}
                </p>
                <h3 className="text-lg font-bold text-slate-900 mt-2 group-hover:text-indigo-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <button
                onClick={() => navigateTo('predictor')}
                className="mt-6 flex items-center justify-between text-xs font-bold text-indigo-600 group-hover:text-indigo-700 pt-3 border-t border-slate-100"
              >
                <span>Launch Predictor</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Study Materials Section */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Curated Academic Library
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                High-Yield Study Materials & Formula Handbooks
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
                Faculty-curated revision notes in PDF and DOC/DOCX formats with protected online viewing and watermarking.
              </p>
            </div>

            <button
              onClick={() => navigateTo('materials')}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0 border border-slate-700"
            >
              <span>Explore All Materials</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredMaterials.map(mat => (
              <div
                key={mat.id}
                className="bg-slate-800/80 rounded-2xl border border-slate-700 p-6 flex flex-col justify-between hover:border-slate-600 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3 text-xs">
                    <span className="font-mono font-bold text-emerald-400 uppercase">
                      {mat.fileFormat} Document
                    </span>
                    <span className="text-slate-400 font-medium">{mat.subject}</span>
                  </div>

                  <h3 className="font-bold text-base text-white line-clamp-2 leading-snug">
                    {mat.title}
                  </h3>

                  <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                    {mat.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-700/60 flex items-center justify-between text-[11px] text-slate-400">
                    <span>{mat.pages} Pages · {mat.fileSize}</span>
                    <span className="flex items-center gap-1">
                      <Download className="w-3 h-3 text-slate-400" />
                      {mat.downloadCount} downloads
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2">
                  <button
                    onClick={() => openDocumentViewer(mat)}
                    className="flex-1 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Read Online</span>
                  </button>

                  <button
                    onClick={() => {
                      if (!currentStudent) {
                        openAuthModal('login');
                      } else {
                        downloadDocument(mat);
                      }
                    }}
                    className="px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                    title="Download Note"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Document Protection & DRM Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl border border-slate-800">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 flex items-center gap-1.5 w-fit">
              <ShieldCheck className="w-4 h-4" />
              Document Protection & Security Architecture
            </span>

            <h2 className="text-2xl sm:text-3xl font-extrabold mt-3">
              Safeguarding Faculty Academic Property
            </h2>

            <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
              EduPredict protects proprietary faculty study materials through a multi-tier security framework:
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
                <p className="font-bold text-white flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Dynamic Student Watermarking
                </p>
                <p className="text-slate-400 mt-1">
                  Diagonal overlays render the student's name, verified email, and session timestamp across document pages.
                </p>
              </div>

              <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
                <p className="font-bold text-white flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Copy & Context-Menu Protection
                </p>
                <p className="text-slate-400 mt-1">
                  Browser right-click menus and text-scraping actions are restricted within the protected document viewer.
                </p>
              </div>

              <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
                <p className="font-bold text-white flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Student Identity Authentication
                </p>
                <p className="text-slate-400 mt-1">
                  Document downloads require valid student registration and active login session verification.
                </p>
              </div>

              <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
                <p className="font-bold text-white flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Audited Access & Download Logs
                </p>
                <p className="text-slate-400 mt-1">
                  Every document access event is logged with timestamp, student ID, and IP fingerprint in the faculty log.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Workflow */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">
            System Workflow
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            How EduPredict Powers Student Admissions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center">
            <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-base mx-auto mb-4">
              01
            </div>
            <h3 className="text-base font-bold text-slate-900">Enter Exam Rank & Category</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Select your competitive exam (KCET, NEET, JEE Main, COMEDK), enter your closing merit rank, and specify your reservation quota.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center">
            <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-base mx-auto mb-4 shadow-md shadow-indigo-600/30">
              02
            </div>
            <h3 className="text-base font-bold text-slate-900">Calculate Probability Tiers</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              The engine compares your ranking against verified multi-round closing cutoffs, categorizing colleges into High, Moderate, and Low Chance brackets.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center">
            <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-base mx-auto mb-4">
              03
            </div>
            <h3 className="text-base font-bold text-slate-900">Build Option Entry Strategy</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Generate an official counseling choice-filling sheet with dream choices, realistic matches, and guaranteed safeties, plus verified study notes.
            </p>
          </div>
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">
            Aspirant Trust
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Trusted by Top Karnataka & National Rankers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              quote: "The option entry sheet gave me the exact confidence I needed during KEA Round 1. I locked RVCE Computer Science right within my rank bracket.",
              name: "Ananya Deshmukh",
              role: "KCET Rank #342 · Enrolled at RVCE CSE",
              exam: "KCET 2025"
            },
            {
              quote: "The NEET score-to-rank converter matched my 645 marks accurately to BMCRI Bangalore. The watermarked biology notes were indispensable.",
              name: "Karthik Gowda",
              role: "NEET UG AIR #2,890 · BMCRI Bengaluru",
              exam: "NEET UG 2025"
            },
            {
              quote: "Unlike generic calculators that spit out random percentages, EduPredict sorted premier colleges first and accounted for my 2A reservation quota accurately.",
              name: "Sneha Hegde",
              role: "KCET Rank #1,480 · MSRIT Information Science",
              exam: "KCET 2025"
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  "{item.quote}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <p className="text-xs font-bold text-slate-900">{item.name}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Essential information regarding college prediction accuracy, quotas, and notes access
          </p>
        </div>

        <div className="space-y-3">
          {[
            {
              q: 'How are admission probabilities (High, Moderate, Low Chance) calculated?',
              a: 'The algorithm compares your merit rank with the verified closing cutoffs from previous counselling rounds (Round 1, Round 2, Mop-Up). High Chance corresponds to ranks comfortably within the closing cutoff; Moderate Chance represents competitive margins within 125%; Low Chance represents aspirational reach colleges.'
            },
            {
              q: 'What formats are supported for study materials?',
              a: 'EduPredict supports PDF, DOC, and DOCX documents uploaded exclusively by the single authorized administrator. Documents can be previewed directly in the protected viewer and downloaded with individual student licensing watermarks.'
            },
            {
              q: 'Why does the viewer have watermarks and disabled right-click?',
              a: 'Student-specific diagonal watermarks discourage unauthorized copying and commercial resale of faculty-prepared notes, protecting the integrity of academic materials.'
            },
            {
              q: 'How does the authorized administrator manage the platform?',
              a: 'The sole authorized administrator accesses the dedicated administrative console to upload notes, update cutoffs, review student accounts, and broadcast counseling updates.'
            }
          ].map((faq, i) => (
            <div key={i} className="bg-white rounded-xl border border-slate-200 p-4">
              <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-indigo-600 shrink-0" />
                {faq.q}
              </h4>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed pl-6">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
