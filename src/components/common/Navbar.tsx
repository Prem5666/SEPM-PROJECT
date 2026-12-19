import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  GraduationCap,
  BookOpen,
  Compass,
  User,
  LogOut,
  Menu,
  X,
  Bookmark,
  ShieldCheck,
  ChevronDown,
  Lock,
  ExternalLink
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    currentPage,
    navigateTo,
    currentStudent,
    logoutStudent,
    openAuthModal,
    bookmarkedCollegeIds,
    isAdminLoggedIn,
    logoutAdmin
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo & Professional Identity */}
          <div
            onClick={() => {
              navigateTo('home');
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-xs group-hover:bg-indigo-600 transition-colors">
              <GraduationCap className="w-5 h-5 text-indigo-400 group-hover:text-white transition-colors" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
                  Edu<span className="text-indigo-600">Predict</span>
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 hidden sm:block">
                College Prediction & Academic Notes Platform
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            <button
              onClick={() => navigateTo('home')}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
                currentPage === 'home'
                  ? 'bg-slate-100 text-slate-900 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Home
            </button>

            <button
              onClick={() => navigateTo('predictor')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
                currentPage === 'predictor'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-700 hover:text-indigo-600 hover:bg-slate-50'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>College Predictor</span>
            </button>

            <button
              onClick={() => navigateTo('materials')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
                currentPage === 'materials'
                  ? 'bg-slate-100 text-slate-900 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <BookOpen className="w-4 h-4 text-slate-400" />
              <span>Study Materials</span>
            </button>

            <button
              onClick={() => navigateTo('about')}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
                currentPage === 'about'
                  ? 'bg-slate-100 text-slate-900 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              About
            </button>

            <button
              onClick={() => navigateTo('contact')}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
                currentPage === 'contact'
                  ? 'bg-slate-100 text-slate-900 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Right Action: Student Authentication, Admin Status & Dashboard */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* If Admin is logged in, show discreet Admin indicator */}
            {isAdminLoggedIn && (
              <button
                onClick={() => navigateTo('admin-portal')}
                className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs hover:bg-slate-800 transition-colors"
                title="Single Administrator Terminal"
              >
                <Lock className="w-3 h-3 text-emerald-400" />
                <span className="hidden sm:inline">Admin Terminal</span>
              </button>
            )}

            {currentStudent ? (
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-2.5 p-1.5 sm:px-3 sm:py-1.5 rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all text-left"
                >
                  <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-2xs">
                    {currentStudent.fullName.charAt(0)}
                  </div>
                  <div className="hidden sm:block">
                    <p className="text-xs font-bold text-slate-900 leading-tight">
                      {currentStudent.fullName}
                    </p>
                    <p className="text-[10px] text-slate-500 truncate max-w-[120px]">
                      {currentStudent.targetExam || 'KCET'} Candidate
                    </p>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {profileDropdownOpen && (
                  <div
                    onMouseLeave={() => setProfileDropdownOpen(false)}
                    className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                  >
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Registered Student</p>
                      <p className="text-sm font-bold text-slate-900 mt-0.5">{currentStudent.fullName}</p>
                      <p className="text-xs text-slate-500 truncate">{currentStudent.email}</p>
                    </div>

                    <button
                      onClick={() => {
                        navigateTo('dashboard');
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-indigo-600 flex items-center gap-2.5 transition-colors"
                    >
                      <User className="w-4 h-4 text-slate-400" />
                      Student Dashboard & Forecaster
                    </button>

                    <button
                      onClick={() => {
                        navigateTo('dashboard');
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-indigo-600 flex items-center justify-between transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <Bookmark className="w-4 h-4 text-slate-400" />
                        Saved Colleges
                      </span>
                      {bookmarkedCollegeIds.length > 0 && (
                        <span className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full font-bold">
                          {bookmarkedCollegeIds.length}
                        </span>
                      )}
                    </button>

                    <div className="border-t border-slate-100 mt-1 pt-1">
                      <button
                        onClick={() => {
                          logoutStudent();
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-2.5 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openAuthModal('login')}
                  className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={() => openAuthModal('register')}
                  className="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-xs transition-all hover:scale-[1.02]"
                >
                  Create Account
                </button>
              </div>
            )}

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-3 border-t border-slate-100 space-y-1">
            <button
              onClick={() => {
                navigateTo('home');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
                currentPage === 'home' ? 'bg-slate-100 text-slate-900' : 'text-slate-700'
              }`}
            >
              Home Overview
            </button>

            <button
              onClick={() => {
                navigateTo('predictor');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 ${
                currentPage === 'predictor' ? 'bg-indigo-600 text-white' : 'text-slate-700'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>College Predictor</span>
            </button>

            <button
              onClick={() => {
                navigateTo('materials');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 ${
                currentPage === 'materials' ? 'bg-slate-100 text-slate-900' : 'text-slate-700'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Study Materials & Notes</span>
            </button>

            <button
              onClick={() => {
                navigateTo('about');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
                currentPage === 'about' ? 'bg-slate-100 text-slate-900' : 'text-slate-700'
              }`}
            >
              About EduPredict
            </button>

            <button
              onClick={() => {
                navigateTo('contact');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
                currentPage === 'contact' ? 'bg-slate-100 text-slate-900' : 'text-slate-700'
              }`}
            >
              Contact & Support
            </button>

            <div className="pt-2 border-t border-slate-100">
              <button
                onClick={() => {
                  navigateTo('admin-portal');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3.5 py-2 text-xs font-medium text-slate-500 hover:text-slate-900 flex items-center gap-1.5"
              >
                <Lock className="w-3 h-3 text-slate-400" />
                <span>Faculty & Admin Terminal</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
