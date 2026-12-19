import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { ExamType, PredictionInput, PredictionResult } from '../../types';
import { CollegeCard } from './CollegeCard';
import { CollegeComparisonModal } from './CollegeComparisonModal';
import {
  Compass,
  Filter,
  Sparkles,
  TrendingUp,
  Bookmark,
  Printer,
  Scale,
  RotateCcw,
  AlertCircle,
  Search,
  SlidersHorizontal,
  LayoutGrid,
  ListOrdered,
  Award,
  IndianRupee,
  Briefcase,
  CheckCircle2,
  HelpCircle,
  ArrowUpDown,
  FileSpreadsheet
} from 'lucide-react';
import confetti from 'canvas-confetti';

type SortOption = 'recommended' | 'probability' | 'nirf' | 'package' | 'fees';
type ViewMode = 'cards' | 'choiceSheet';

export const CollegePredictor: React.FC = () => {
  const {
    runPrediction,
    savePredictionToHistory,
    currentStudent,
    openAuthModal,
    comparedCollegeIds,
    setCompareModalOpen,
    showToast
  } = useApp();

  // Inputs
  const [exam, setExam] = useState<ExamType>('KCET');
  const [rank, setRank] = useState<number | ''>(1250);
  const [category, setCategory] = useState<string>('GM');
  const [preferredCourse, setPreferredCourse] = useState<string>('All');
  const [location, setLocation] = useState<string>('All');
  const [counsellingRound, setCounsellingRound] = useState<string>('Round 1');
  const [collegeTypeFilter, setCollegeTypeFilter] = useState<string>('All');

  // Additional helper states
  const [neetScore, setNeetScore] = useState<number | ''>('');
  const [showNeetConverter, setShowNeetConverter] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [viewMode, setViewMode] = useState<ViewMode>('cards');

  // Probability Filter & Search
  const [filterProbability, setFilterProbability] = useState<'All' | 'High Chance' | 'Moderate Chance' | 'Low Chance'>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Results state
  const [results, setResults] = useState<PredictionResult[]>([]);
  const [hasSearched, setHasSearched] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Quick preset rank suggestions per examination
  const quickRanksByExam: Record<ExamType, { label: string; rank: number; note: string }[]> = {
    KCET: [
      { label: 'Rank #100', rank: 100, note: 'Top 0.1% (RVCE, BMSCE, Ramaiah)' },
      { label: 'Rank #1,250', rank: 1250, note: 'Premier Tier (UVCE, PES)' },
      { label: 'Rank #5,000', rank: 5000, note: 'Top 10 Tier (DSCE, BIT, SIT)' },
      { label: 'Rank #15,000', rank: 15000, note: 'Autonomous Tier (RNSIT, NIE, BNMIT)' },
      { label: 'Rank #35,000', rank: 35000, note: 'Govt & Mid-Tier (GECs, CIT, DBIT)' },
      { label: 'Rank #65,000', rank: 65000, note: 'Regional (GEC Haveri, EWIT)' }
    ],
    NEET: [
      { label: 'AIR 850', rank: 850, note: '680+ Marks (AIIMS / Top National)' },
      { label: 'AIR 3,500', rank: 3500, note: '640 Marks (BMCRI / MMC Premier)' },
      { label: 'AIR 18,000', rank: 18000, note: '590 Marks (State Govt Medical)' },
      { label: 'AIR 45,000', rank: 45000, note: '530 Marks (Semi-Govt / Private)' },
      { label: 'AIR 80,000', rank: 80000, note: '480 Marks (Deemed / Mop-Up)' }
    ],
    'JEE Main': [
      { label: 'AIR 1,500', rank: 1500, note: 'NITK Surathkal / Trichy CSE' },
      { label: 'AIR 6,500', rank: 6500, note: 'Premier NIT Circuit Branches' },
      { label: 'AIR 18,000', rank: 18000, note: 'Top IIITs & State NITs' },
      { label: 'AIR 42,000', rank: 42000, note: 'National GFTIs & Core Engg' }
    ],
    COMEDK: [
      { label: 'Rank #450', rank: 450, note: 'RVCE / BMSCE Computer Science' },
      { label: 'Rank #1,800', rank: 1800, note: 'MSRIT / Dayananda Sagar Top' },
      { label: 'Rank #6,500', rank: 6500, note: 'Bangalore Top 8 Institutions' },
      { label: 'Rank #18,000', rank: 18000, note: 'Established Private Colleges' }
    ]
  };

  // Convert NEET Score (out of 720) to approximate All India Rank (AIR)
  const convertNeetScoreToRank = (score: number): number => {
    if (score >= 710) return 150;
    if (score >= 700) return 450;
    if (score >= 680) return 1200;
    if (score >= 650) return 3800;
    if (score >= 620) return 9500;
    if (score >= 600) return 15500;
    if (score >= 570) return 26000;
    if (score >= 540) return 41000;
    if (score >= 500) return 65000;
    if (score >= 450) return 110000;
    if (score >= 400) return 175000;
    return 250000;
  };

  const handleNeetScoreChange = (scoreVal: number | '') => {
    setNeetScore(scoreVal);
    if (typeof scoreVal === 'number' && scoreVal > 0) {
      const estimatedRank = convertNeetScoreToRank(scoreVal);
      setRank(estimatedRank);
    }
  };

  // Update default category and course when exam changes
  useEffect(() => {
    setPreferredCourse('All');
    if (exam === 'KCET') {
      setCategory('GM');
      if (typeof rank !== 'number' || rank > 80000) setRank(1250);
    } else if (exam === 'NEET') {
      setCategory('General');
      if (typeof rank !== 'number' || rank > 80000) setRank(3500);
    } else if (exam === 'JEE Main') {
      setCategory('General');
      if (typeof rank !== 'number' || rank > 80000) setRank(3500);
    } else if (exam === 'COMEDK') {
      setCategory('GM');
      if (typeof rank !== 'number' || rank > 80000) setRank(1800);
    }
  }, [exam]);

  // Real-time automatic prediction calculation with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      const finalRank = Number(rank);
      if (finalRank && finalRank > 0) {
        const input: PredictionInput = {
          exam,
          rank: finalRank,
          category,
          preferredCourse: preferredCourse === 'All' ? '' : preferredCourse,
          location: location === 'All' ? '' : location,
          counsellingRound,
          collegeTypeFilter: collegeTypeFilter === 'All' ? undefined : collegeTypeFilter
        };

        const res = runPrediction(input);
        setResults(res);
        setHasSearched(true);
      }
    }, 150);

    return () => clearTimeout(timer);
  }, [exam, rank, category, preferredCourse, location, counsellingRound, collegeTypeFilter]);

  // Explicit calculation button handler with confetti celebration
  const executePrediction = (rankToUse?: number) => {
    const finalRank = rankToUse !== undefined ? rankToUse : Number(rank);
    if (!finalRank || finalRank <= 0) {
      showToast('Please enter a valid examination rank greater than 0.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const input: PredictionInput = {
        exam,
        rank: finalRank,
        category,
        preferredCourse: preferredCourse === 'All' ? '' : preferredCourse,
        location: location === 'All' ? '' : location,
        counsellingRound,
        collegeTypeFilter: collegeTypeFilter === 'All' ? undefined : collegeTypeFilter
      };

      const res = runPrediction(input);
      setResults(res);
      setHasSearched(true);
      setIsSubmitting(false);

      const highChances = res.filter(r => r.admissionProbability === 'High Chance');
      if (highChances.length > 0) {
        confetti({
          particleCount: 50,
          spread: 70,
          origin: { y: 0.65 }
        });
      }
    }, 200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executePrediction();
  };

  const handleSaveToDashboard = () => {
    if (!currentStudent) {
      openAuthModal('login');
      return;
    }
    const input: PredictionInput = {
      exam,
      rank: Number(rank),
      category,
      preferredCourse,
      location,
      counsellingRound
    };
    savePredictionToHistory(input, results);
  };

  const handlePrintReport = () => {
    window.print();
  };

  // Helper to extract numeric package for sorting
  const parsePackageVal = (pkgStr?: string): number => {
    if (!pkgStr) return 0;
    const match = pkgStr.match(/[\d.]+/);
    return match ? parseFloat(match[0]) : 0;
  };

  // Helper to extract numeric fee for sorting
  const parseFeeVal = (feeStr?: string): number => {
    if (!feeStr) return 9999999;
    const clean = feeStr.replace(/[^\d]/g, '');
    return clean ? parseInt(clean, 10) : 9999999;
  };

  // Filtered & Sorted Results
  const displayedResults = useMemo(() => {
    let list = results.filter(r => {
      const matchProb = filterProbability === 'All' || r.admissionProbability === filterProbability;
      const matchSearch =
        !searchQuery ||
        r.college.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.cutoffRecord.course.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.college.location.toLowerCase().includes(searchQuery.toLowerCase());
      return matchProb && matchSearch;
    });

    if (sortBy === 'probability') {
      return [...list].sort((a, b) => b.probabilityScore - a.probabilityScore);
    }
    if (sortBy === 'nirf') {
      return [...list].sort((a, b) => {
        const rA = a.college.nirfRank ?? 999;
        const rB = b.college.nirfRank ?? 999;
        return rA - rB;
      });
    }
    if (sortBy === 'package') {
      return [...list].sort((a, b) => {
        const pkgA = parsePackageVal(a.cutoffRecord.avgPlacementPackage || a.college.highlights[0]);
        const pkgB = parsePackageVal(b.cutoffRecord.avgPlacementPackage || b.college.highlights[0]);
        return pkgB - pkgA;
      });
    }
    if (sortBy === 'fees') {
      return [...list].sort((a, b) => {
        const feeA = parseFeeVal(a.cutoffRecord.feesPerYear);
        const feeB = parseFeeVal(b.cutoffRecord.feesPerYear);
        return feeA - feeB;
      });
    }

    // Default 'recommended': AppContext authoritative prestige and selectivity sort
    return list;
  }, [results, filterProbability, searchQuery, sortBy]);

  const highCount = results.filter(r => r.admissionProbability === 'High Chance').length;
  const modCount = results.filter(r => r.admissionProbability === 'Moderate Chance').length;
  const lowCount = results.filter(r => r.admissionProbability === 'Low Chance').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Page Header */}
      <div className="mb-8 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold mb-3">
          <Compass className="w-4 h-4 text-indigo-600" />
          <span>Module 1: Rank-Based College Prediction System</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Find Your Ideal College & Branch
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600">
          Enter your competitive examination rank, category, and preferred branches to calculate your historical admission probability across Karnataka and Premier National Institutions.
        </p>
      </div>

      {/* Main Prediction Form Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 mb-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Exam Selection Pills */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                1. Select Competitive Examination *
              </label>
              <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Live Auto-Predict Active
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { id: 'KCET', label: 'KCET', subtitle: 'Karnataka Engineering' },
                { id: 'NEET', label: 'NEET UG', subtitle: 'National Medical (MBBS)' },
                { id: 'JEE Main', label: 'JEE Main', subtitle: 'NITs & IIITs National' },
                { id: 'COMEDK', label: 'COMEDK', subtitle: 'Karnataka Private Engg' }
              ].map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setExam(item.id as ExamType)}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    exam === item.id
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-600/20'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-white'
                  }`}
                >
                  <p className="font-bold text-sm sm:text-base leading-tight">{item.label}</p>
                  <p className={`text-[11px] mt-0.5 ${exam === item.id ? 'text-indigo-100' : 'text-slate-500'}`}>
                    {item.subtitle}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Core Prediction Inputs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Rank Input */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  2. Examination Rank *
                </label>
                {exam === 'NEET' && (
                  <button
                    type="button"
                    onClick={() => setShowNeetConverter(!showNeetConverter)}
                    className="text-[11px] text-indigo-600 font-semibold hover:underline"
                  >
                    {showNeetConverter ? 'Use Rank' : 'Enter by Marks'}
                  </button>
                )}
              </div>

              {exam === 'NEET' && showNeetConverter ? (
                <div>
                  <input
                    type="number"
                    min="100"
                    max="720"
                    placeholder="NEET Score (e.g. 640/720)"
                    value={neetScore}
                    onChange={e => handleNeetScoreChange(e.target.value === '' ? '' : Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 text-sm font-semibold text-slate-900 font-mono rounded-xl border border-indigo-300 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 bg-indigo-50/30"
                  />
                  <p className="text-[11px] text-indigo-700 font-medium mt-1">
                    {neetScore ? `Estimated AIR: ~${rank?.toLocaleString()}` : 'Enter score out of 720'}
                  </p>
                </div>
              ) : (
                <div>
                  <input
                    type="number"
                    min="1"
                    max="1000000"
                    required
                    placeholder="e.g. 1250"
                    value={rank}
                    onChange={e => setRank(e.target.value === '' ? '' : Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 text-sm font-semibold text-slate-900 font-mono rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">State / All India Closing Rank</p>
                </div>
              )}
            </div>

            {/* Category Dropdown (Contextual to Exam) */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                3. Reservation Category *
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full px-3 py-2.5 text-sm font-medium rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 bg-white"
              >
                {exam === 'KCET' && (
                  <>
                    <option value="GM">GM (General Merit)</option>
                    <option value="2A">2A (OBC Category 2A)</option>
                    <option value="2B">2B (OBC Category 2B)</option>
                    <option value="3A">3A (Vokkaliga / Allied)</option>
                    <option value="3B">3B (Lingayat / Allied)</option>
                    <option value="SC">SC (Scheduled Caste)</option>
                    <option value="ST">ST (Scheduled Tribe)</option>
                    <option value="1G">1G (Category 1)</option>
                  </>
                )}
                {exam === 'NEET' && (
                  <>
                    <option value="General">General / Open (UR)</option>
                    <option value="OBC">OBC (Other Backward Class)</option>
                    <option value="EWS">EWS (Economically Weaker Section)</option>
                    <option value="SC">SC (Scheduled Caste)</option>
                    <option value="ST">ST (Scheduled Tribe)</option>
                  </>
                )}
                {exam === 'JEE Main' && (
                  <>
                    <option value="General">General / Open</option>
                    <option value="OBC">OBC-NCL</option>
                    <option value="EWS">GEN-EWS</option>
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                  </>
                )}
                {exam === 'COMEDK' && (
                  <>
                    <option value="GM">General Merit (GM)</option>
                    <option value="HKR">Hyderabad-Karnataka (HKR)</option>
                  </>
                )}
              </select>
              <p className="text-[11px] text-slate-500 mt-1">Applied reservation quota</p>
            </div>

            {/* Preferred Course */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                4. Preferred Course / Branch
              </label>
              <select
                value={preferredCourse}
                onChange={e => setPreferredCourse(e.target.value)}
                className="w-full px-3 py-2.5 text-sm font-medium rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 bg-white"
              >
                <option value="All">All Courses / Branches</option>
                {exam !== 'NEET' ? (
                  <>
                    <option value="Computer Science and Engineering">Computer Science (CSE)</option>
                    <option value="Artificial Intelligence">AI & Machine Learning (AIML)</option>
                    <option value="Information Science">Information Science (ISE)</option>
                    <option value="Electronics & Communication">Electronics & Comm (ECE)</option>
                    <option value="Data Science">Data Science (AIDS)</option>
                    <option value="Electrical and Electronics">Electrical & Electronics (EEE)</option>
                    <option value="Mechanical Engineering">Mechanical Engineering (ME)</option>
                  </>
                ) : (
                  <>
                    <option value="MBBS">MBBS (Medicine & Surgery)</option>
                    <option value="BDS">BDS (Dental Surgery)</option>
                  </>
                )}
              </select>
              <p className="text-[11px] text-slate-500 mt-1">Filter by branch interest</p>
            </div>

            {/* Location */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                5. Location / City
              </label>
              <select
                value={location}
                onChange={e => setLocation(e.target.value)}
                className="w-full px-3 py-2.5 text-sm font-medium rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 bg-white"
              >
                <option value="All">All Locations</option>
                <option value="Bengaluru">Bengaluru</option>
                <option value="Mysuru">Mysuru</option>
                <option value="Mangaluru">Mangaluru / Surathkal</option>
                <option value="Hubballi">Hubballi / Dharwad</option>
                <option value="Belagavi">Belagavi</option>
                <option value="Kalaburagi">Kalaburagi</option>
                <option value="Tumakuru">Tumakuru</option>
                <option value="Hassan">Hassan</option>
                <option value="Davangere">Davangere</option>
                <option value="Shivamogga">Shivamogga</option>
                <option value="New Delhi">New Delhi</option>
              </select>
              <p className="text-[11px] text-slate-500 mt-1">Geographic preference</p>
            </div>
          </div>

          {/* Quick Rank Selector Chips */}
          <div className="bg-slate-50/80 rounded-2xl p-3 border border-slate-200">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                Quick Rank Benchmarks for {exam}:
              </span>
              <span className="text-[10px] text-slate-400">(Click any chip for instant simulation)</span>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {quickRanksByExam[exam]?.map(preset => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setRank(preset.rank);
                    if (exam === 'NEET') setShowNeetConverter(false);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                    rank === preset.rank
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50'
                  }`}
                  title={preset.note}
                >
                  <span>{preset.label}</span>
                  <span className={`text-[10px] ml-1.5 font-normal ${rank === preset.rank ? 'text-indigo-100' : 'text-slate-500'}`}>
                    • {preset.note.split('(')[0]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Secondary filter & Submit bar */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100">
            <div className="flex items-center gap-3 w-full sm:w-auto flex-wrap">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-600">Round:</span>
                <div className="flex items-center gap-1">
                  {['Round 1', 'Round 2', 'Mop-Up Round'].map(rnd => (
                    <button
                      key={rnd}
                      type="button"
                      onClick={() => setCounsellingRound(rnd)}
                      className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors ${
                        counsellingRound === rnd
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {rnd}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-600">Type:</span>
                <select
                  value={collegeTypeFilter}
                  onChange={e => setCollegeTypeFilter(e.target.value)}
                  className="px-2.5 py-1 text-xs font-medium rounded-lg border border-slate-200 bg-white"
                >
                  <option value="All">All Types</option>
                  <option value="Autonomous">Autonomous</option>
                  <option value="Government">Government</option>
                  <option value="Private">Private</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => {
                  setRank(1250);
                  setCategory(exam === 'NEET' || exam === 'JEE Main' ? 'General' : 'GM');
                  setPreferredCourse('All');
                  setLocation('All');
                  setCounsellingRound('Round 1');
                  setCollegeTypeFilter('All');
                }}
                className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-medium flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>{isSubmitting ? 'Evaluating Cutoffs...' : 'Calculate Predicted Colleges'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Prediction Output Results Area */}
      {hasSearched && (
        <div className="space-y-6">
          {/* Summary Metric Counters Bar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 flex-wrap">
                <span>Prediction Summary for Rank #{typeof rank === 'number' ? rank.toLocaleString() : rank}</span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700">
                  {exam} • {category} • {counsellingRound}
                </span>
              </h2>
              <p className="text-xs text-slate-500 mt-1 flex items-center gap-2">
                <span>Evaluated across {results.length} distinct college branch cutoffs.</span>
                <span className="text-emerald-700 font-medium">✓ No duplicate college & branch pairs</span>
              </p>
            </div>

            {/* Probability pill counters */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setFilterProbability('All')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  filterProbability === 'All'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                All ({results.length})
              </button>

              <button
                onClick={() => setFilterProbability('High Chance')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-all ${
                  filterProbability === 'High Chance'
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>High Chance ({highCount})</span>
              </button>

              <button
                onClick={() => setFilterProbability('Moderate Chance')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-all ${
                  filterProbability === 'Moderate Chance'
                    ? 'bg-amber-500 text-slate-950 border-amber-500'
                    : 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                <span>Moderate ({modCount})</span>
              </button>

              <button
                onClick={() => setFilterProbability('Low Chance')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-all ${
                  filterProbability === 'Low Chance'
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-rose-50 text-rose-800 border-rose-200 hover:bg-rose-100'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <span>Low Chance ({lowCount})</span>
              </button>
            </div>

            {/* Action buttons: Save & Print */}
            <div className="flex items-center gap-2 no-print">
              <button
                onClick={handleSaveToDashboard}
                className="px-3.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                title="Save this forecast to student profile"
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>Save Forecast</span>
              </button>

              <button
                onClick={handlePrintReport}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                title="Print or export prediction report"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Report</span>
              </button>
            </div>
          </div>

          {/* Search, Sort & View Controls Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200">
            {/* Search Input */}
            <div className="relative flex-1 w-full sm:w-auto">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search college name, course or city..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 hover:bg-white focus:bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end flex-wrap">
              {/* Sort By Dropdown */}
              <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-xl border border-slate-200">
                <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-xs font-semibold text-slate-600">Sort:</span>
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value as SortOption)}
                  className="bg-transparent text-xs font-semibold text-slate-800 focus:outline-hidden cursor-pointer"
                >
                  <option value="recommended">Prestige & Selectivity (RVCE, BMSCE...)</option>
                  <option value="probability">Highest Probability First</option>
                  <option value="nirf">NIRF Ranking (Top Ranked First)</option>
                  <option value="package">Highest Placement Package</option>
                  <option value="fees">Lowest Tuition Fees</option>
                </select>
              </div>

              {/* View Mode Toggle: Cards vs Option Entry Choice Sheet */}
              <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200">
                <button
                  type="button"
                  onClick={() => setViewMode('cards')}
                  className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                    viewMode === 'cards' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                  title="Card Grid View"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">Cards</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('choiceSheet')}
                  className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                    viewMode === 'choiceSheet' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                  title="Option Entry Counselling Choice-Filling View"
                >
                  <ListOrdered className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">Option Entry Sheet</span>
                </button>
              </div>

              {comparedCollegeIds.length > 0 && (
                <button
                  onClick={() => setCompareModalOpen(true)}
                  className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-xs transition-colors shrink-0"
                >
                  <Scale className="w-4 h-4" />
                  <span>Compare ({comparedCollegeIds.length})</span>
                </button>
              )}
            </div>
          </div>

          {/* College Cards Grid View */}
          {viewMode === 'cards' && (
            displayedResults.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedResults.map(res => (
                  <CollegeCard
                    key={res.id}
                    result={res}
                    userRank={Number(rank)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-lg mx-auto">
                <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                  <Filter className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-800">No Matching Colleges Found</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Try widening your filters to "All Courses", selecting "All Locations", or testing a higher rank bracket.
                </p>
                <button
                  onClick={() => {
                    setPreferredCourse('All');
                    setLocation('All');
                    setFilterProbability('All');
                    setSearchQuery('');
                  }}
                  className="mt-4 px-4 py-2 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-xl hover:bg-indigo-100"
                >
                  Reset Branch and City Filters
                </button>
              </div>
            )
          )}

          {/* Option Entry Choice Sheet View (Official KEA / JoSAA Counselling Strategy) */}
          {viewMode === 'choiceSheet' && (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="p-5 border-b border-slate-100 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <FileSpreadsheet className="w-4 h-4 text-indigo-600" />
                    <span>Official Option-Entry Choice Sheet (Strategy Plan)</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Recommended ordering for official KEA / JoSAA counselling choice filling based on prestige and admission probability.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">
                    Total Choices: <strong className="text-slate-800">{displayedResults.length}</strong>
                  </span>
                  <button
                    onClick={handlePrintReport}
                    className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Export Sheet</span>
                  </button>
                </div>
              </div>

              {displayedResults.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-slate-100/80 text-slate-700 font-bold uppercase tracking-wider border-b border-slate-200">
                        <th className="py-3 px-4">Choice #</th>
                        <th className="py-3 px-4">Strategy Tier</th>
                        <th className="py-3 px-4">College Name</th>
                        <th className="py-3 px-4">Course / Branch</th>
                        <th className="py-3 px-4">Location</th>
                        <th className="py-3 px-4">Prev. Cutoff</th>
                        <th className="py-3 px-4">Your Margin</th>
                        <th className="py-3 px-4">Annual Fees</th>
                        <th className="py-3 px-4">Admission Chance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {displayedResults.map((item, idx) => {
                        const choiceNum = idx + 1;
                        let tierBadge = {
                          label: 'Dream Reach',
                          bg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
                          icon: '🚀'
                        };
                        if (item.admissionProbability === 'High Chance') {
                          tierBadge = {
                            label: choiceNum <= 10 ? 'Primary Realistic' : 'Guaranteed Safety',
                            bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
                            icon: '🎯'
                          };
                        } else if (item.admissionProbability === 'Moderate Chance') {
                          tierBadge = {
                            label: 'Competitive Target',
                            bg: 'bg-amber-50 text-amber-700 border-amber-200',
                            icon: '⚖️'
                          };
                        }

                        const diff = item.cutoffRecord.cutoffRank - Number(rank);

                        return (
                          <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                            <td className="py-3 px-4 font-mono font-bold text-slate-900">
                              #{choiceNum.toString().padStart(2, '0')}
                            </td>
                            <td className="py-3 px-4">
                              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border ${tierBadge.bg}`}>
                                <span>{tierBadge.icon}</span>
                                <span>{tierBadge.label}</span>
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="font-bold text-slate-900">{item.college.name}</div>
                              <div className="text-[11px] text-slate-500 flex items-center gap-2">
                                <span>{item.college.type}</span>
                                {item.college.nirfRank && <span>• NIRF #{item.college.nirfRank}</span>}
                              </div>
                            </td>
                            <td className="py-3 px-4 font-medium text-slate-800">
                              {item.cutoffRecord.course}
                            </td>
                            <td className="py-3 px-4 text-slate-600">
                              {item.college.location}
                            </td>
                            <td className="py-3 px-4 font-mono font-semibold text-slate-700">
                              {item.cutoffRecord.cutoffRank.toLocaleString()}
                            </td>
                            <td className="py-3 px-4 font-mono font-semibold">
                              {diff >= 0 ? (
                                <span className="text-emerald-700">+{diff.toLocaleString()} (Safe)</span>
                              ) : (
                                <span className="text-rose-600">{diff.toLocaleString()} (Reach)</span>
                              )}
                            </td>
                            <td className="py-3 px-4 font-semibold text-slate-700">
                              {item.cutoffRecord.feesPerYear || 'Government Fee'}
                            </td>
                            <td className="py-3 px-4">
                              <span
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold ${
                                  item.admissionProbability === 'High Chance'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : item.admissionProbability === 'Moderate Chance'
                                    ? 'bg-amber-100 text-amber-900'
                                    : 'bg-rose-100 text-rose-800'
                                }`}
                              >
                                {item.probabilityScore}% • {item.admissionProbability}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-8 text-center text-xs text-slate-500">
                  No colleges match the selected filter criteria.
                </div>
              )}
            </div>
          )}

          {/* Official SRS Disclaimer Banner (Section 4.2 Requirement) */}
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3 leading-relaxed">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Important Admission Guidance & Regulatory Disclaimer</p>
              <p className="text-amber-800 mt-0.5">
                Predictions are estimates computed using audited previous-year closing rank cutoff data and do not guarantee final seat allotment. Actual counselling seat matrix depends on annual student choice preferences, reservation roster shifts, and official exam authority (KEA, MCC, JoSAA, COMEDK) seat allocations.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Side-by-side comparison modal */}
      <CollegeComparisonModal />
    </div>
  );
};
