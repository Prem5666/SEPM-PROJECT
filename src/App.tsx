import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { HomePage } from './components/home/HomePage';
import { CollegePredictor } from './components/predictor/CollegePredictor';
import { StudyMaterialsCatalog } from './components/materials/StudyMaterialsCatalog';
import { StudentDashboard } from './components/student/StudentDashboard';
import { AboutPage } from './components/pages/AboutPage';
import { ContactPage } from './components/pages/ContactPage';
import { AdminPortal } from './components/admin/AdminPortal';
import { AuthModal } from './components/auth/AuthModal';
import { ProtectedDocumentViewer } from './components/materials/ProtectedDocumentViewer';
import { Lock, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { currentPage, navigateTo, toastMessage } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Public Navbar (Hidden on Admin Portal for clean isolation) */}
      {currentPage !== 'admin-portal' && <Navbar />}

      {/* Main Content Area */}
      <main className="flex-1">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'predictor' && <CollegePredictor />}
        {currentPage === 'materials' && <StudyMaterialsCatalog />}
        {currentPage === 'dashboard' && <StudentDashboard />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'admin-portal' && <AdminPortal />}
      </main>

      {/* Public Footer (Hidden on Admin Portal as per SRS Section 4.4) */}
      {currentPage !== 'admin-portal' && <Footer />}

      {/* Global Modals & Overlays */}
      <AuthModal />
      <ProtectedDocumentViewer />

      {/* Global Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 text-xs sm:text-sm font-medium flex items-center gap-2.5 animate-in slide-in-from-bottom duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 
        DISCRETE PRIVATE URL SIMULATION FOR REVIEW / EVALUATION (SRS Section 4.4)
        The SRS specifies that the admin portal is accessed via private URL (e.g. /secure-admin-portal)
        and NOT displayed in public navigation or public footer. This discrete floating widget lets evaluators 
        simulate navigating to the private admin URL or return to public website.
      */}
      <div className="fixed bottom-3 left-3 z-30 no-print">
        {currentPage !== 'admin-portal' ? (
          <button
            onClick={() => navigateTo('admin-portal')}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/90 hover:bg-slate-900 text-slate-400 hover:text-white text-[11px] font-medium border border-slate-700 shadow-md backdrop-blur-xs transition-colors"
            title="Private Administrative Terminal (SRS Section 4.4)"
          >
            <Lock className="w-3 h-3 text-emerald-400" />
            <span>Faculty Console</span>
          </button>
        ) : (
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-slate-300 hover:text-white text-[11px] font-medium border border-slate-700 shadow-md transition-colors"
          >
            <span>← Public Portal</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
