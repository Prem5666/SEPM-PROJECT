import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  User,
  Compass,
  Bookmark,
  FileText,
  Clock,
  Download,
  Trash2,
  ExternalLink,
  ChevronRight,
  Sparkles,
  MapPin,
  TrendingUp,
  LogOut,
  Calendar,
  Phone,
  Mail,
  ShieldCheck
} from 'lucide-react';

export const StudentDashboard: React.FC = () => {
  const {
    currentStudent,
    logoutStudent,
    navigateTo,
    savedPredictions,
    deleteSavedPrediction,
    bookmarkedCollegeIds,
    toggleBookmarkCollege,
    colleges,
    accessLogs,
    openDocumentViewer,
    materials
  } = useApp();

  const [activeTab, setActiveTab] = useState<'predictions' | 'bookmarks' | 'downloads' | 'profile'>('predictions');

  if (!currentStudent) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 bg-white rounded-3xl border border-slate-200 shadow-sm text-center">
        <User className="w-12 h-12 text-slate-400 mx-auto mb-3" />
        <h2 className="text-xl font-bold text-slate-900">Student Sign In Required</h2>
        <p className="text-sm text-slate-600 mt-2">
          Please log in to your registered student account to view saved predictions and bookmarked colleges.
        </p>
        <button
          onClick={() => navigateTo('home')}
          className="mt-6 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-sm transition-all"
        >
          Return to Home
        </button>
      </div>
    );
  }

  // Bookmarked colleges
  const bookmarkedColleges = colleges.filter(c => bookmarkedCollegeIds.includes(c.id));

  // Access logs for current student
  const myAccessLogs = accessLogs.filter(l => l.studentId === currentStudent.id || l.studentEmail === currentStudent.email);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Student Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center font-bold text-2xl text-white shadow-lg shrink-0">
            {currentStudent.fullName.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold">{currentStudent.fullName}</h1>
              <span className="text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-semibold">
                Active Student
              </span>
            </div>
            <p className="text-sm text-slate-300 mt-1 flex items-center gap-2 flex-wrap">
              <span>{currentStudent.email}</span>
              <span>•</span>
              <span>Target: {currentStudent.targetExam || 'KCET & JEE'}</span>
            </p>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => navigateTo('predictor')}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all shadow-md shadow-indigo-600/30"
          >
            <Compass className="w-4 h-4" />
            <span>New Prediction</span>
          </button>

          <button
            onClick={logoutStudent}
            className="px-4 py-2.5 bg-white/10 hover:bg-rose-500 text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Log Out</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 mb-6 overflow-x-auto">
        <button
          onClick={() => setActiveTab('predictions')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors shrink-0 ${
            activeTab === 'predictions'
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Saved Predictions</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 font-bold">
            {savedPredictions.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('bookmarks')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors shrink-0 ${
            activeTab === 'bookmarks'
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          <span>Bookmarked Colleges</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-200 text-slate-800 font-bold">
            {bookmarkedColleges.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('downloads')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors shrink-0 ${
            activeTab === 'downloads'
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>My Material Access Log</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-200 text-slate-800 font-bold">
            {myAccessLogs.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors shrink-0 ${
            activeTab === 'profile'
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Profile Details</span>
        </button>
      </div>

      {/* Tab 1: Saved Predictions */}
      {activeTab === 'predictions' && (
        <div className="space-y-4">
          {savedPredictions.length > 0 ? (
            savedPredictions.map(pred => (
              <div
                key={pred.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:border-slate-300 transition-all space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200">
                        {pred.exam}
                      </span>
                      <span className="text-sm font-bold text-slate-900">
                        Rank #{pred.rank.toLocaleString()} ({pred.category})
                      </span>
                      <span className="text-xs text-slate-500">• {pred.counsellingRound}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Saved on {pred.date} • Preference: {pred.preferredCourse || 'All Courses'}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5 text-xs font-semibold">
                      <span className="px-2 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {pred.highChanceCount} High
                      </span>
                      <span className="px-2 py-1 rounded bg-amber-50 text-amber-800 border border-amber-200">
                        {pred.moderateChanceCount} Moderate
                      </span>
                      <span className="px-2 py-1 rounded bg-rose-50 text-rose-700 border border-rose-200">
                        {pred.lowChanceCount} Low
                      </span>
                    </div>

                    <button
                      onClick={() => deleteSavedPrediction(pred.id)}
                      className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition-colors"
                      title="Delete prediction record"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Top colleges preview in this saved prediction */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Top Eligible Institutions
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {pred.results.slice(0, 3).map(item => (
                      <div
                        key={item.id}
                        className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs"
                      >
                        <p className="font-bold text-slate-900 truncate">{item.college.name}</p>
                        <p className="text-slate-600 truncate">{item.cutoffRecord.course}</p>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="font-mono text-indigo-600 font-bold">
                            Cutoff: #{item.cutoffRecord.cutoffRank.toLocaleString()}
                          </span>
                          <span
                            className={`font-semibold ${
                              item.admissionProbability === 'High Chance'
                                ? 'text-emerald-700'
                                : item.admissionProbability === 'Moderate Chance'
                                ? 'text-amber-700'
                                : 'text-rose-700'
                            }`}
                          >
                            {item.admissionProbability}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-md mx-auto">
              <Compass className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800">No Saved Predictions Yet</h3>
              <p className="text-xs text-slate-500 mt-1">
                Run a college prediction query using your examination rank and click "Save to Dashboard" to keep track of your choices.
              </p>
              <button
                onClick={() => navigateTo('predictor')}
                className="mt-4 px-4 py-2 bg-indigo-600 text-white text-xs font-semibold rounded-xl hover:bg-indigo-700"
              >
                Launch College Predictor
              </button>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Bookmarked Colleges */}
      {activeTab === 'bookmarks' && (
        <div>
          {bookmarkedColleges.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bookmarkedColleges.map(col => (
                <div
                  key={col.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded">
                        {col.type}
                      </span>
                      <button
                        onClick={() => toggleBookmarkCollege(col.id)}
                        className="text-indigo-600 hover:text-slate-400 p-1"
                        title="Remove bookmark"
                      >
                        <Bookmark className="w-4 h-4 fill-current" />
                      </button>
                    </div>

                    <h4 className="font-bold text-slate-900 text-base mt-2">{col.name}</h4>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {col.location}, {col.state}
                    </p>

                    <div className="mt-4 space-y-1.5 text-xs text-slate-600">
                      <p>• Rating: <strong className="text-slate-800">⭐ {col.rating}</strong></p>
                      <p>• Accreditation: <strong className="text-slate-800">{col.accredited}</strong></p>
                      {col.nirfRank && (
                        <p>• NIRF National Ranking: <strong className="text-amber-600">#{col.nirfRank}</strong></p>
                      )}
                    </div>
                  </div>

                  <a
                    href={col.website}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 text-center py-2 px-3 rounded-xl border border-slate-300 hover:border-indigo-500 hover:text-indigo-600 text-xs font-semibold text-slate-700 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Visit College Website</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-md mx-auto">
              <Bookmark className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800">No Bookmarked Colleges</h3>
              <p className="text-xs text-slate-500 mt-1">
                Click the bookmark ribbon on any college card to shortlist it here for counselling round review.
              </p>
              <button
                onClick={() => navigateTo('predictor')}
                className="mt-4 px-4 py-2 bg-indigo-600 text-white text-xs font-semibold rounded-xl hover:bg-indigo-700"
              >
                Browse Colleges
              </button>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Access Logs & Downloads */}
      {activeTab === 'downloads' && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base">
                Your Security Audited Material Activity
              </h3>
              <p className="text-xs text-slate-500">
                In compliance with SRS Section 6, all document accesses and licensed downloads are watermarked and logged.
              </p>
            </div>
          </div>

          {myAccessLogs.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {myAccessLogs.map(log => (
                <div key={log.id} className="p-4 flex items-center justify-between text-xs gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2 py-1 rounded font-bold uppercase tracking-wider text-[10px] ${
                        log.action === 'DOWNLOAD'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                      }`}
                    >
                      {log.action}
                    </span>
                    <div>
                      <p className="font-bold text-slate-900">{log.materialTitle}</p>
                      <p className="text-slate-500 text-[11px] mt-0.5">
                        {log.timestamp} • {log.ipAddress}
                      </p>
                    </div>
                  </div>

                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Watermarked & Licensed
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-xs text-slate-500">
              No document activity yet. Visit the Study Materials catalog to read notes or download formula handbooks.
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Student Profile Details */}
      {activeTab === 'profile' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs max-w-2xl">
          <h3 className="font-bold text-slate-900 text-lg mb-4">Student Profile & Registration Info</h3>
          <div className="space-y-4 text-sm">
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500 flex items-center gap-2">
                <User className="w-4 h-4 text-slate-400" />
                Full Name
              </span>
              <span className="font-semibold text-slate-900">{currentStudent.fullName}</span>
            </div>

            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500 flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-400" />
                Email Address
              </span>
              <span className="font-semibold text-slate-900">{currentStudent.email}</span>
            </div>

            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500 flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-400" />
                Mobile Number
              </span>
              <span className="font-semibold text-slate-900">{currentStudent.mobileNumber}</span>
            </div>

            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500 flex items-center gap-2">
                <Compass className="w-4 h-4 text-slate-400" />
                Target Competitive Exam
              </span>
              <span className="font-semibold text-indigo-600">{currentStudent.targetExam || 'KCET'}</span>
            </div>

            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-400" />
                Registration Date
              </span>
              <span className="font-semibold text-slate-700">{currentStudent.registeredAt}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
