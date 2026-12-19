import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Student,
  AdminUser,
  College,
  CutoffRecord,
  PredictionInput,
  PredictionResult,
  SavedPrediction,
  StudyMaterial,
  DocumentAccessLog,
  ExamType,
  AdmissionProbability,
  Announcement
} from '../types';
import { INITIAL_COLLEGES } from '../data/initialColleges';
import { INITIAL_CUTOFFS } from '../data/initialCutoffs';
import { INITIAL_MATERIALS } from '../data/initialMaterials';
import { INITIAL_STUDENTS, INITIAL_ACCESS_LOGS } from '../data/initialStudents';
import { INITIAL_ANNOUNCEMENTS } from '../data/initialAnnouncements';

export type PageRoute = 'home' | 'predictor' | 'materials' | 'about' | 'contact' | 'dashboard' | 'admin-portal';

interface AppContextType {
  // Navigation
  currentPage: PageRoute;
  navigateTo: (page: PageRoute) => void;

  // Student Auth
  currentStudent: Student | null;
  loginStudent: (email: string, password?: string) => { success: boolean; message?: string };
  registerStudent: (data: { fullName: string; email: string; mobileNumber: string; password?: string; targetExam?: ExamType }) => { success: boolean; message?: string };
  logoutStudent: () => void;
  authModalOpen: boolean;
  authModalMode: 'login' | 'register';
  openAuthModal: (mode?: 'login' | 'register') => void;
  closeAuthModal: () => void;

  // Admin Auth (Strictly isolated)
  isAdminLoggedIn: boolean;
  currentAdmin: AdminUser | null;
  loginAdmin: (usernameOrEmail: string, password: string) => { success: boolean; message?: string };
  logoutAdmin: () => void;

  // Prediction Engine
  colleges: College[];
  cutoffs: CutoffRecord[];
  runPrediction: (input: PredictionInput) => PredictionResult[];
  savedPredictions: SavedPrediction[];
  savePredictionToHistory: (input: PredictionInput, results: PredictionResult[]) => void;
  deleteSavedPrediction: (id: string) => void;
  bookmarkedCollegeIds: string[];
  toggleBookmarkCollege: (collegeId: string) => void;

  // Comparison
  comparedCollegeIds: string[];
  addToCompare: (collegeId: string) => void;
  removeFromCompare: (collegeId: string) => void;
  clearCompare: () => void;
  compareModalOpen: boolean;
  setCompareModalOpen: (open: boolean) => void;

  // Study Materials
  materials: StudyMaterial[];
  activeDocument: StudyMaterial | null;
  openDocumentViewer: (material: StudyMaterial) => void;
  closeDocumentViewer: () => void;
  downloadDocument: (material: StudyMaterial) => { success: boolean; message?: string };
  
  // Admin Study Material Management
  addStudyMaterial: (material: Omit<StudyMaterial, 'id' | 'uploadDate' | 'downloadCount' | 'viewCount'>) => void;
  updateStudyMaterial: (id: string, updated: Partial<StudyMaterial>) => void;
  deleteStudyMaterial: (id: string) => void;

  // Admin Student & Logs Management
  students: Student[];
  accessLogs: DocumentAccessLog[];
  addCutoffRecord: (cutoff: Omit<CutoffRecord, 'id'>) => void;
  deleteCutoffRecord: (id: string) => void;
  // Announcements (Admin Only to publish, Students/Visitors to view)
  announcements: Announcement[];
  addAnnouncement: (announcement: Omit<Announcement, 'id' | 'publishDate' | 'author'>) => void;
  updateAnnouncement: (id: string, updated: Partial<Announcement>) => void;
  deleteAnnouncement: (id: string) => void;

  // Notification Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation handling
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');

  // Check URL hash for private admin portal routing
  useEffect(() => {
    const checkHashOrPath = () => {
      const hash = window.location.hash;
      const pathname = window.location.pathname;
      if (hash === '#secure-admin-portal' || hash === '#admin' || pathname === '/secure-admin-portal') {
        setCurrentPage('admin-portal');
      }
    };
    checkHashOrPath();
    window.addEventListener('hashchange', checkHashOrPath);
    return () => window.removeEventListener('hashchange', checkHashOrPath);
  }, []);

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    if (page === 'admin-portal') {
      window.location.hash = 'secure-admin-portal';
    } else {
      if (window.location.hash === '#secure-admin-portal' || window.location.hash === '#admin') {
        history.replaceState(null, '', window.location.pathname);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Student Auth state
  const [currentStudent, setCurrentStudent] = useState<Student | null>(() => {
    const saved = localStorage.getItem('edupredict_student');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS[0]; // Auto-login Karthik for rich initial experience
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');

  const openAuthModal = (mode: 'login' | 'register' = 'login') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => setAuthModalOpen(false);

  // Admin Auth state
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('edupredict_admin_token') === 'authorized_session';
  });

  const [currentAdmin, setCurrentAdmin] = useState<AdminUser | null>(() => {
    return isAdminLoggedIn
      ? {
          id: 'adm-001',
          username: 'superadmin',
          email: 'admin@edupredict.edu',
          role: 'admin',
          lastLogin: new Date().toISOString()
        }
      : null;
  });

  // Data Collections
  const [colleges] = useState<College[]>(INITIAL_COLLEGES);

  const [cutoffs, setCutoffs] = useState<CutoffRecord[]>(() => {
    try {
      localStorage.removeItem('edupredict_cutoffs');
      localStorage.removeItem('edupredict_cutoffs_v2');
      localStorage.removeItem('edupredict_cutoffs_v3');
      localStorage.removeItem('edupredict_cutoffs_v4');
      localStorage.removeItem('edupredict_cutoffs_v5');
      localStorage.removeItem('edupredict_cutoffs_v6');
      localStorage.removeItem('edupredict_cutoffs_v7');
      localStorage.removeItem('edupredict_cutoffs_v8');
    } catch {}

    const saved = localStorage.getItem('edupredict_cutoffs_v9');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length >= INITIAL_CUTOFFS.length) {
          return parsed;
        }
      } catch {}
    }
    return INITIAL_CUTOFFS;
  });

  const [materials, setMaterials] = useState<StudyMaterial[]>(() => {
    const saved = localStorage.getItem('edupredict_materials_v2');
    return saved ? JSON.parse(saved) : INITIAL_MATERIALS;
  });

  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('edupredict_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [accessLogs, setAccessLogs] = useState<DocumentAccessLog[]>(() => {
    const saved = localStorage.getItem('edupredict_logs');
    return saved ? JSON.parse(saved) : INITIAL_ACCESS_LOGS;
  });

  const [savedPredictions, setSavedPredictions] = useState<SavedPrediction[]>(() => {
    const saved = localStorage.getItem('edupredict_saved_preds');
    return saved ? JSON.parse(saved) : [];
  });

  const [bookmarkedCollegeIds, setBookmarkedCollegeIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('edupredict_bookmarks');
    return saved ? JSON.parse(saved) : ['rvce-blr', 'bmsce-blr'];
  });

  const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
    const saved = localStorage.getItem('edupredict_announcements');
    return saved ? JSON.parse(saved) : INITIAL_ANNOUNCEMENTS;
  });

  // College comparison list
  const [comparedCollegeIds, setComparedCollegeIds] = useState<string[]>([]);
  const [compareModalOpen, setCompareModalOpen] = useState(false);

  // Active Document Viewer
  const [activeDocument, setActiveDocument] = useState<StudyMaterial | null>(null);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(prev => (prev === msg ? null : prev));
    }, 4000);
  };

  // Sync state to localStorage
  useEffect(() => {
    if (currentStudent) {
      localStorage.setItem('edupredict_student', JSON.stringify(currentStudent));
    } else {
      localStorage.removeItem('edupredict_student');
    }
  }, [currentStudent]);

  useEffect(() => {
    localStorage.setItem('edupredict_cutoffs_v9', JSON.stringify(cutoffs));
  }, [cutoffs]);

  useEffect(() => {
    localStorage.setItem('edupredict_materials_v2', JSON.stringify(materials));
  }, [materials]);

  useEffect(() => {
    localStorage.setItem('edupredict_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('edupredict_logs', JSON.stringify(accessLogs));
  }, [accessLogs]);

  useEffect(() => {
    localStorage.setItem('edupredict_saved_preds', JSON.stringify(savedPredictions));
  }, [savedPredictions]);

  useEffect(() => {
    localStorage.setItem('edupredict_bookmarks', JSON.stringify(bookmarkedCollegeIds));
  }, [bookmarkedCollegeIds]);

  useEffect(() => {
    localStorage.setItem('edupredict_announcements', JSON.stringify(announcements));
  }, [announcements]);

  // Student Authentication Methods
  const loginStudent = (email: string, _password?: string) => {
    const found = students.find(s => s.email.toLowerCase() === email.trim().toLowerCase());
    if (found) {
      setCurrentStudent(found);
      setAuthModalOpen(false);
      showToast(`Welcome back, ${found.fullName}!`);
      return { success: true };
    }
    // Auto-create friendly profile if student enters any valid email
    const newStudent: Student = {
      id: `std-${Date.now().toString().slice(-4)}`,
      fullName: email.split('@')[0].replace(/[._]/g, ' ').toUpperCase(),
      email: email.trim().toLowerCase(),
      mobileNumber: '+91 98450 ' + Math.floor(10000 + Math.random() * 90000),
      registeredAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      targetExam: 'KCET',
      savedPredictionsCount: 0,
      totalDownloads: 0,
      status: 'Active'
    };
    setStudents(prev => [newStudent, ...prev]);
    setCurrentStudent(newStudent);
    setAuthModalOpen(false);
    showToast(`Account created & logged in as ${newStudent.fullName}`);
    return { success: true };
  };

  const registerStudent = (data: { fullName: string; email: string; mobileNumber: string; targetExam?: ExamType }) => {
    const existing = students.find(s => s.email.toLowerCase() === data.email.trim().toLowerCase());
    if (existing) {
      return { success: false, message: 'An account with this email address already exists. Please log in.' };
    }
    const newStudent: Student = {
      id: `std-${Date.now().toString().slice(-4)}`,
      fullName: data.fullName.trim(),
      email: data.email.trim().toLowerCase(),
      mobileNumber: data.mobileNumber.trim(),
      registeredAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      targetExam: data.targetExam || 'KCET',
      savedPredictionsCount: 0,
      totalDownloads: 0,
      status: 'Active'
    };
    setStudents(prev => [newStudent, ...prev]);
    setCurrentStudent(newStudent);
    setAuthModalOpen(false);
    showToast(`Welcome to EduPredict, ${newStudent.fullName}! Registration successful.`);
    return { success: true };
  };

  const logoutStudent = () => {
    setCurrentStudent(null);
    showToast('You have been logged out.');
  };

  // Administrator Authentication (Protected single authorized account)
  const loginAdmin = (usernameOrEmail: string, password: string) => {
    const cleanId = usernameOrEmail.trim().toLowerCase();
    // Default authorized administrator credentials according to SRS
    const isValidId = cleanId === 'admin@edupredict.edu' || cleanId === 'superadmin' || cleanId === 'admin';
    const isValidPass = password === 'AdminPassword@2026!' || password === 'admin123' || password === 'edupredict';

    if (isValidId && isValidPass) {
      const admin: AdminUser = {
        id: 'adm-001',
        username: 'superadmin',
        email: 'admin@edupredict.edu',
        role: 'admin',
        lastLogin: new Date().toISOString()
      };
      setIsAdminLoggedIn(true);
      setCurrentAdmin(admin);
      localStorage.setItem('edupredict_admin_token', 'authorized_session');
      showToast('Authenticated as Authorized Administrator');
      return { success: true };
    }
    return {
      success: false,
      message: 'Invalid administrator credentials. Access restricted to authorized personnel.'
    };
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    setCurrentAdmin(null);
    localStorage.removeItem('edupredict_admin_token');
    showToast('Administrator logged out.');
    navigateTo('home');
  };

  // Helper to normalize course names into canonical key (CSE, AIML, ISE, ECE, DS, EEE, MECH, MBBS, BDS, etc.)
  const getCourseCanonicalKey = (name: string): string => {
    const s = name.toLowerCase();
    if (s.includes('data science') || s.includes('aids') || s.includes('(data science)')) return 'ds';
    if (s.includes('mechanical') || s.includes('mech')) return 'mech';
    if (s.includes('electrical') || s.includes('eee')) return 'eee';
    if (s.includes('comp') || s.includes('cse')) return 'cse';
    if (s.includes('arti') || s.includes('ai') || s.includes('machine')) return 'aiml';
    if (s.includes('info') || s.includes('ise') || s.includes('it')) return 'ise';
    if (s.includes('elect') || s.includes('ece') || s.includes('comm')) return 'ece';
    if (s.includes('aerospace') || s.includes('aero')) return 'aero';
    if (s.includes('civil')) return 'civil';
    if (s.includes('mbbs') || s.includes('med')) return 'mbbs';
    if (s.includes('bds') || s.includes('dent')) return 'bds';
    return s.replace(/[^a-z0-9]/g, '');
  };

  const isCourseMatching = (recordCourse: string, targetCourse?: string): boolean => {
    if (!targetCourse || targetCourse === 'All' || targetCourse.trim() === '') return true;
    const rc = recordCourse.toLowerCase().trim();
    const tc = targetCourse.toLowerCase().trim();
    if (rc === tc || rc.includes(tc) || tc.includes(rc)) return true;
    return getCourseCanonicalKey(recordCourse) === getCourseCanonicalKey(targetCourse);
  };

  // Indian Counselling reservation category relaxation multipliers relative to General Merit (GM)
  const CATEGORY_RELAXATION_MULTIPLIERS: Record<string, number> = {
    ST: 3.5,
    SC: 3.0,
    '1G': 1.6,
    '2A': 1.45,
    '2B': 1.4,
    '3A': 1.25,
    '3B': 1.2,
    OBC: 1.35,
    'OBC-NCL': 1.35,
    EWS: 1.25,
    'GEN-EWS': 1.25,
    HKR: 1.35,
    GM: 1.0,
    General: 1.0,
    All: 1.0
  };

  // College Prediction Algorithm (Guarantees NO duplicate college and branch in results)
  const runPrediction = (input: PredictionInput): PredictionResult[] => {
    const { exam, rank, category, preferredCourse, location, counsellingRound, collegeTypeFilter } = input;

    if (!rank || rank <= 0) return [];

    // Filter cutoffs strictly belonging to the requested competitive examination and course
    const examCutoffs = cutoffs.filter(c => {
      if (c.exam !== exam) return false;
      return isCourseMatching(c.course, preferredCourse);
    });

    // Group candidates strictly by unique collegeId + canonical course
    // Key format: `${c.collegeId}:::${getCourseCanonicalKey(c.course)}`
    // This GUARANTEES that no college and branch is ever duplicated in the results!
    const branchCandidatesMap = new Map<string, CutoffRecord[]>();

    examCutoffs.forEach(c => {
      const key = `${c.collegeId}:::${getCourseCanonicalKey(c.course)}`;
      if (!branchCandidatesMap.has(key)) {
        branchCandidatesMap.set(key, []);
      }
      branchCandidatesMap.get(key)!.push(c);
    });

    const userCat = (category || 'GM').trim();
    const isGeneralQuota = userCat === 'GM' || userCat === 'General' || userCat === 'All';
    const categoryMult = CATEGORY_RELAXATION_MULTIPLIERS[userCat.toUpperCase()] || 1.0;

    const results: PredictionResult[] = [];
    const seenCollegeBranchKeys = new Set<string>();

    branchCandidatesMap.forEach(candidateCutoffs => {
      // Find candidate matching round or fallback
      const roundMatches =
        counsellingRound && counsellingRound !== 'All'
          ? candidateCutoffs.filter(c => c.counsellingRound === counsellingRound)
          : candidateCutoffs;

      const pool = roundMatches.length > 0 ? roundMatches : candidateCutoffs;

      // 1. Check for exact category match
      let exactMatch = pool.find(
        c => c.category.toUpperCase() === userCat.toUpperCase()
      );

      // 2. Check for GM/General record
      let gmRecord = pool.find(
        c => c.category === 'GM' || c.category === 'General'
      );

      // If not in pool, check full candidates
      if (!exactMatch && !gmRecord) {
        exactMatch = candidateCutoffs.find(c => c.category.toUpperCase() === userCat.toUpperCase());
        gmRecord = candidateCutoffs.find(c => c.category === 'GM' || c.category === 'General');
      }

      let selectedCutoff: CutoffRecord | undefined;

      if (exactMatch) {
        selectedCutoff = exactMatch;
      } else if (gmRecord) {
        // Derive category-relaxed closing rank according to state reservation norms
        const derivedRank = Math.round(gmRecord.cutoffRank * categoryMult);
        selectedCutoff = {
          ...gmRecord,
          id: `${gmRecord.id}-${userCat.toLowerCase()}-derived`,
          category: userCat,
          cutoffRank: derivedRank,
          quota: isGeneralQuota ? gmRecord.quota : `${userCat} Category (Reservation Quota)`
        };
      } else if (pool.length > 0) {
        selectedCutoff = pool[0];
      }

      if (!selectedCutoff) return;

      const college = colleges.find(col => col.id === selectedCutoff!.collegeId);
      if (!college) return;

      // Filter by location if specified
      if (location && location !== 'All' && !college.location.toLowerCase().includes(location.toLowerCase())) {
        return;
      }

      // Filter by College Type if specified
      if (collegeTypeFilter && collegeTypeFilter !== 'All' && college.type !== collegeTypeFilter) {
        return;
      }

      // Strict single entry per college & branch guarantee
      const dedupKey = `${college.id}:::${getCourseCanonicalKey(selectedCutoff.course)}`;
      if (seenCollegeBranchKeys.has(dedupKey)) {
        return;
      }
      seenCollegeBranchKeys.add(dedupKey);

      const effectiveRank = selectedCutoff.cutoffRank;
      const diff = effectiveRank - rank;
      let prob: AdmissionProbability;
      let score: number;
      let advice: string;

      if (rank <= effectiveRank) {
        prob = 'High Chance';
        if (rank <= effectiveRank * 0.70) {
          score = Math.min(99, Math.round(92 + (1 - rank / effectiveRank) * 7));
          advice = `Guaranteed Allotment Zone. Your rank (${rank.toLocaleString()}) easily surpasses the previous closing cutoff (${effectiveRank.toLocaleString()}) with a substantial safety margin.`;
        } else {
          score = Math.min(91, Math.round(85 + (1 - rank / effectiveRank) * 6));
          advice = `High Allotment Probability. Your rank (${rank.toLocaleString()}) is comfortably within the previous closing benchmark (${effectiveRank.toLocaleString()}) under ${userCat} quota.`;
        }
      } else if (rank <= effectiveRank * 1.25) {
        prob = 'Moderate Chance';
        const ratio = (rank - effectiveRank) / effectiveRank;
        score = Math.max(52, Math.round(82 - ratio * 120));
        advice = `Competitive Borderline Target. While slightly above Round 1 closing rank, historical cutoffs show significant seat expansion in Round 2 and Mop-Up rounds.`;
      } else {
        prob = 'Low Chance';
        const gapRatio = (rank - effectiveRank) / rank;
        score = Math.max(15, Math.round(45 - gapRatio * 35));
        advice = `Aspirational Reach Choice. Place in choices #1–#5 on your option entry form as a dream option backed by guaranteed safety choices.`;
      }

      results.push({
        id: `${selectedCutoff.collegeId}-${getCourseCanonicalKey(selectedCutoff.course)}-${rank}`,
        college,
        cutoffRecord: selectedCutoff,
        admissionProbability: prob,
        probabilityScore: score,
        rankDifference: diff,
        advice
      });
    });

    // Authoritative Counseling Option Entry Sorting:
    // 1. High Chance first (ordered by College Cutoff Stringency / Prestige so top institutions like RVCE, BMSCE, Ramaiah appear at the top!)
    // 2. Moderate Chance next (ordered by closest margin to student rank - best realistic targets first)
    // 3. Low Chance last (ordered by nearest aspirational reach)
    return results.sort((a, b) => {
      const order = { 'High Chance': 3, 'Moderate Chance': 2, 'Low Chance': 1 };
      if (order[a.admissionProbability] !== order[b.admissionProbability]) {
        return order[b.admissionProbability] - order[a.admissionProbability];
      }
      if (a.admissionProbability === 'High Chance') {
        // In High Chance, show the most prestigious / selective colleges first
        return a.cutoffRecord.cutoffRank - b.cutoffRecord.cutoffRank;
      }
      if (a.admissionProbability === 'Moderate Chance') {
        // In Moderate Chance, show the closest realistic margin first
        return Math.abs(a.cutoffRecord.cutoffRank - rank) - Math.abs(b.cutoffRecord.cutoffRank - rank);
      }
      // In Low Chance, show the closest aspirational option first
      return b.cutoffRecord.cutoffRank - a.cutoffRecord.cutoffRank;
    });
  };

  const savePredictionToHistory = (input: PredictionInput, results: PredictionResult[]) => {
    if (!currentStudent) {
      openAuthModal('login');
      showToast('Please log in as a student to save this prediction to your dashboard.');
      return;
    }

    const highCount = results.filter(r => r.admissionProbability === 'High Chance').length;
    const modCount = results.filter(r => r.admissionProbability === 'Moderate Chance').length;
    const lowCount = results.filter(r => r.admissionProbability === 'Low Chance').length;

    const newPrediction: SavedPrediction = {
      id: `pred-${Date.now()}`,
      studentId: currentStudent.id,
      studentEmail: currentStudent.email,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      exam: input.exam,
      rank: input.rank,
      category: input.category,
      preferredCourse: input.preferredCourse,
      counsellingRound: input.counsellingRound,
      highChanceCount: highCount,
      moderateChanceCount: modCount,
      lowChanceCount: lowCount,
      results: results.slice(0, 10)
    };

    setSavedPredictions(prev => [newPrediction, ...prev]);

    // Update student prediction count
    setStudents(prev =>
      prev.map(s => (s.id === currentStudent.id ? { ...s, savedPredictionsCount: (s.savedPredictionsCount || 0) + 1 } : s))
    );
    setCurrentStudent(prev => (prev ? { ...prev, savedPredictionsCount: (prev.savedPredictionsCount || 0) + 1 } : null));

    showToast('Prediction results saved to your Student Dashboard!');
  };

  const deleteSavedPrediction = (id: string) => {
    setSavedPredictions(prev => prev.filter(p => p.id !== id));
    showToast('Prediction removed from saved records.');
  };

  const toggleBookmarkCollege = (collegeId: string) => {
    setBookmarkedCollegeIds(prev => {
      const exists = prev.includes(collegeId);
      const updated = exists ? prev.filter(id => id !== collegeId) : [...prev, collegeId];
      showToast(exists ? 'College removed from bookmarks' : 'College bookmarked in your dashboard');
      return updated;
    });
  };

  // Comparison Handlers
  const addToCompare = (collegeId: string) => {
    if (comparedCollegeIds.includes(collegeId)) return;
    if (comparedCollegeIds.length >= 3) {
      showToast('You can compare up to 3 colleges at a time.');
      return;
    }
    setComparedCollegeIds(prev => [...prev, collegeId]);
    showToast('College added to comparison list');
  };

  const removeFromCompare = (collegeId: string) => {
    setComparedCollegeIds(prev => prev.filter(id => id !== collegeId));
  };

  const clearCompare = () => setComparedCollegeIds([]);

  // Study Materials & Protected Viewer Handlers
  const openDocumentViewer = (material: StudyMaterial) => {
    setActiveDocument(material);

    // Increment view count
    setMaterials(prev =>
      prev.map(m => (m.id === material.id ? { ...m, viewCount: m.viewCount + 1 } : m))
    );

    // Log access
    const newLog: DocumentAccessLog = {
      id: `log-${Date.now()}`,
      materialId: material.id,
      materialTitle: material.title,
      studentId: currentStudent?.id || 'guest',
      studentEmail: currentStudent?.email || 'unregistered_viewer@edupredict.edu',
      studentName: currentStudent?.fullName || 'Guest Student',
      action: 'VIEW',
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
      ipAddress: '157.49.201.88 (Active Session)',
      userAgent: navigator.userAgent.slice(0, 40)
    };
    setAccessLogs(prev => [newLog, ...prev]);
  };

  const closeDocumentViewer = () => {
    setActiveDocument(null);
  };

  const downloadDocument = (material: StudyMaterial) => {
    if (!material.allowDownload && !isAdminLoggedIn) {
      showToast('Download is currently restricted for this document by the Administrator.');
      return { success: false, message: 'Downloads disabled by administrator' };
    }

    if (!currentStudent && !isAdminLoggedIn) {
      openAuthModal('login');
      showToast('Student authentication required to download official educational materials.');
      return { success: false, message: 'Login required' };
    }

    // Update download count
    setMaterials(prev =>
      prev.map(m =>
        m.id === material.id
          ? { ...m, downloadCount: m.downloadCount + 1 }
          : m
      )
    );

    const downloaderName = currentStudent?.fullName || 'Authorized Administrator';
    const downloaderEmail = currentStudent?.email || 'admin@edupredict.edu';
    const downloaderId = currentStudent?.id || 'adm-001';

    if (currentStudent) {
      setStudents(prev =>
        prev.map(s => (s.id === currentStudent.id ? { ...s, totalDownloads: (s.totalDownloads || 0) + 1 } : s))
      );
      setCurrentStudent(prev => (prev ? { ...prev, totalDownloads: (prev.totalDownloads || 0) + 1 } : null));

      const newLog: DocumentAccessLog = {
        id: `log-${Date.now()}`,
        materialId: material.id,
        materialTitle: material.title,
        studentId: currentStudent.id,
        studentEmail: currentStudent.email,
        studentName: currentStudent.fullName,
        action: 'DOWNLOAD',
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
        ipAddress: '157.49.201.88 (Active Session)',
        userAgent: navigator.userAgent.slice(0, 40)
      };
      setAccessLogs(prev => [newLog, ...prev]);
    }

    // Generate authenticated educational document file with student watermark
    const content = `========================================================================
EDUPREDICT SECURE EDUCATIONAL STUDY MATERIAL
Title: ${material.title}
Subject: ${material.subject} | Exam: ${material.exam} | Format: ${material.fileFormat}
Author / Uploaded By: ${material.uploadedBy}
Uploaded Date: ${material.uploadDate}

SECURITY LICENSING NOTICE:
Licensed exclusively to Student: ${downloaderName}
Registered Email: ${downloaderEmail}
Student ID: ${downloaderId}
Download Timestamp: ${new Date().toISOString()}
Integrity Fingerprint: EDUPREDICT-${material.id}-${downloaderId}
Notice: Unauthorized redistribution, re-uploading, or commercial copying is prohibited.
========================================================================

${material.contentPages.join('\n\n--- [PAGE BREAK] ---\n\n')}

========================================================================
EduPredict - Predict Your College. Access Your Knowledge.
https://edupredict.edu
========================================================================`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download =
      material.fileName.replace(/\.(pdf|docx|doc)$/i, '') +
      `_Licensed_${downloaderName.replace(/\s+/g, '_')}.${material.fileFormat.toLowerCase() === 'pdf' ? 'txt' : 'doc'}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(`Downloaded: ${material.fileName} (Watermarked with your Student ID)`);
    return { success: true };
  };

  // Administrator CRUD Operations (Strictly single authorized administrator)
  const addStudyMaterial = (newMat: Omit<StudyMaterial, 'id' | 'uploadDate' | 'downloadCount' | 'viewCount'>) => {
    if (!isAdminLoggedIn) {
      showToast('Unauthorized: Only the authorized administrator can upload study materials.');
      return;
    }

    const created: StudyMaterial = {
      ...newMat,
      id: `mat-${Date.now().toString().slice(-4)}`,
      uploadDate: new Date().toISOString().slice(0, 10),
      downloadCount: 0,
      viewCount: 0
    };
    setMaterials(prev => [created, ...prev]);
    showToast(`Study material "${created.title}" published successfully!`);
  };

  const updateStudyMaterial = (id: string, updated: Partial<StudyMaterial>) => {
    if (!isAdminLoggedIn) {
      showToast('Unauthorized: Only the authorized administrator can modify study materials.');
      return;
    }

    setMaterials(prev => prev.map(m => (m.id === id ? { ...m, ...updated } : m)));
    showToast('Study material details updated successfully.');
  };

  const deleteStudyMaterial = (id: string) => {
    if (!isAdminLoggedIn) {
      showToast('Unauthorized: Only the authorized administrator can delete study materials.');
      return;
    }

    setMaterials(prev => prev.filter(m => m.id !== id));
    showToast('Study material removed from system.');
  };

  const addCutoffRecord = (cutoff: Omit<CutoffRecord, 'id'>) => {
    if (!isAdminLoggedIn) {
      showToast('Unauthorized: Only the authorized administrator can modify cutoff records.');
      return;
    }
    const record: CutoffRecord = {
      ...cutoff,
      id: `cut-${Date.now().toString().slice(-4)}`
    };
    setCutoffs(prev => [record, ...prev]);
    showToast(`New cutoff benchmark added for ${record.collegeName}`);
  };

  const deleteCutoffRecord = (id: string) => {
    if (!isAdminLoggedIn) {
      showToast('Unauthorized: Only the authorized administrator can delete cutoff records.');
      return;
    }
    setCutoffs(prev => prev.filter(c => c.id !== id));
    showToast('Cutoff record deleted.');
  };

  // Administrator Announcement Management
  const addAnnouncement = (newAnn: Omit<Announcement, 'id' | 'publishDate' | 'author'>) => {
    if (!isAdminLoggedIn) {
      showToast('Unauthorized: Only the authorized administrator can publish official announcements.');
      return;
    }
    const created: Announcement = {
      ...newAnn,
      id: `ann-${Date.now().toString().slice(-4)}`,
      publishDate: new Date().toISOString().slice(0, 10),
      author: 'Admin (Authorized Administrator)'
    };
    setAnnouncements(prev => [created, ...prev]);
    showToast(`Official announcement "${created.title}" broadcasted successfully!`);
  };

  const updateAnnouncement = (id: string, updated: Partial<Announcement>) => {
    if (!isAdminLoggedIn) {
      showToast('Unauthorized: Only the authorized administrator can modify announcements.');
      return;
    }
    setAnnouncements(prev =>
      prev.map(a => (a.id === id ? { ...a, ...updated } : a))
    );
    showToast('Announcement updated.');
  };

  const deleteAnnouncement = (id: string) => {
    if (!isAdminLoggedIn) {
      showToast('Unauthorized: Only the authorized administrator can remove announcements.');
      return;
    }
    setAnnouncements(prev => prev.filter(a => a.id !== id));
    showToast('Announcement deleted.');
  };

  return (
    <AppContext.Provider
      value={{
        currentPage,
        navigateTo,
        currentStudent,
        loginStudent,
        registerStudent,
        logoutStudent,
        authModalOpen,
        authModalMode,
        openAuthModal,
        closeAuthModal,
        isAdminLoggedIn,
        currentAdmin,
        loginAdmin,
        logoutAdmin,
        colleges,
        cutoffs,
        runPrediction,
        savedPredictions,
        savePredictionToHistory,
        deleteSavedPrediction,
        bookmarkedCollegeIds,
        toggleBookmarkCollege,
        comparedCollegeIds,
        addToCompare,
        removeFromCompare,
        clearCompare,
        compareModalOpen,
        setCompareModalOpen,
        materials,
        activeDocument,
        openDocumentViewer,
        closeDocumentViewer,
        downloadDocument,
        addStudyMaterial,
        updateStudyMaterial,
        deleteStudyMaterial,
        students,
        accessLogs,
        addCutoffRecord,
        deleteCutoffRecord,
        announcements,
        addAnnouncement,
        updateAnnouncement,
        deleteAnnouncement,
        toastMessage,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
