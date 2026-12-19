import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StudyMaterial } from '../../types';
import { MaterialUploadModal } from './MaterialUploadModal';
import { StudentManagement } from './StudentManagement';
import { AccessLogsViewer } from './AccessLogsViewer';
import { CutoffsManager } from './CutoffsManager';
import { AnnouncementManagement } from './AnnouncementManagement';
import {
  Lock,
  ShieldAlert,
  Upload,
  BookOpen,
  Users,
  Eye,
  Download,
  Database,
  Trash2,
  Edit3,
  LogOut,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  FileText,
  Bell
} from 'lucide-react';

export const AdminPortal: React.FC = () => {
  const {
    isAdminLoggedIn,
    currentAdmin,
    loginAdmin,
    logoutAdmin,
    materials,
    students,
    accessLogs,
    cutoffs,
    announcements,
    deleteStudyMaterial,
    openDocumentViewer,
    navigateTo
  } = useApp();

  // Login form state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);

  // Active admin tab
  const [activeTab, setActiveTab] = useState<'overview' | 'materials' | 'announcements' | 'students' | 'logs' | 'cutoffs'>('overview');

  // Upload/Edit modal
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<StudyMaterial | null>(null);

  const handleAdminLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    const res = loginAdmin(username, password);
    if (!res.success) {
      setLoginError(res.message || 'Access denied.');
    }
  };

  const handleDemoFill = () => {
    setUsername('admin@edupredict.edu');
    setPassword('AdminPassword@2026!');
  };

  // If not logged in as Admin, show the private authentication screen
  if (!isAdminLoggedIn) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center p-4 bg-slate-950 text-white">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          {/* Glowing accent */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex items-center gap-2 mb-3">
            <span className="text-[10px] uppercase font-bold tracking-widest text-rose-400 bg-rose-950/60 border border-rose-800 px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <Lock className="w-3 h-3" />
              Restricted Area • SRS Section 4.4
            </span>
          </div>

          <h2 className="text-2xl font-black tracking-tight text-white">
            Secure Administrator Portal
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            This private administrative terminal is isolated from public navigation. Only authorized personnel may access study material uploads and student registry.
          </p>

          {loginError && (
            <div className="mt-4 p-3 rounded-xl bg-rose-950/50 border border-rose-800 text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleAdminLoginSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Admin Username or Email
              </label>
              <input
                type="text"
                required
                placeholder="admin@edupredict.edu"
                value={username}
                onChange={e => setUsername(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-800/80 rounded-xl border border-slate-700 text-white text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-800/80 rounded-xl border border-slate-700 text-white text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-xs sm:text-sm shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>Authenticate & Enter Admin Console</span>
            </button>
          </form>

          {/* Quick Demo Credentials Autofill for Evaluation */}
          <div className="mt-6 pt-5 border-t border-slate-800">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">Evaluation Demo Access:</span>
              <button
                type="button"
                onClick={handleDemoFill}
                className="text-indigo-400 hover:text-indigo-300 font-semibold underline"
              >
                Auto-fill Admin Credentials
              </button>
            </div>
            <p className="text-[11px] text-slate-500 mt-1 font-mono">
              Username: <span className="text-slate-300">admin@edupredict.edu</span> | Pass: <span className="text-slate-300">AdminPassword@2026!</span>
            </p>
          </div>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              ← Back to EduPredict Public Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Calculate high-level stats
  const totalDownloads = materials.reduce((acc, m) => acc + (m.downloadCount || 0), 0);
  const totalViews = materials.reduce((acc, m) => acc + (m.viewCount || 0), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Admin Top Header Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              Private Administrator Console (SRS v1.0)
            </span>
            <span className="text-xs text-slate-400">
              Logged in as: <strong className="text-white">{currentAdmin?.email}</strong>
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
            EduPredict Management Center
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Full administrative authority over study materials, cutoff records, and document security logs.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => {
              setEditingMaterial(null);
              setUploadModalOpen(true);
            }}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all"
          >
            <Upload className="w-4 h-4" />
            <span>Upload New Material</span>
          </button>

          <button
            onClick={logoutAdmin}
            className="px-3.5 py-2.5 bg-slate-800 hover:bg-rose-600 text-slate-200 hover:text-white font-semibold rounded-xl text-xs sm:text-sm flex items-center gap-2 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Exit Admin</span>
          </button>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 mb-6 overflow-x-auto">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors shrink-0 ${
            activeTab === 'overview'
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>System Overview</span>
        </button>

        <button
          onClick={() => setActiveTab('materials')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors shrink-0 ${
            activeTab === 'materials'
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Manage Materials ({materials.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('announcements')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors shrink-0 ${
            activeTab === 'announcements'
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <Bell className="w-4 h-4" />
          <span>Announcements ({announcements.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('students')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors shrink-0 ${
            activeTab === 'students'
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Student Registry ({students.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('logs')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors shrink-0 ${
            activeTab === 'logs'
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <Eye className="w-4 h-4" />
          <span>Access & Download Logs ({accessLogs.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('cutoffs')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors shrink-0 ${
            activeTab === 'cutoffs'
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>Cutoff Benchmarks ({cutoffs.length})</span>
        </button>
      </div>

      {/* Tab 1: System Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Key Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Total Published Notes
              </span>
              <p className="text-3xl font-bold text-slate-900 font-mono mt-1">
                {materials.length}
              </p>
              <p className="text-[11px] text-emerald-600 mt-1 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                PDF, DOC & DOCX Formats
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Registered Students
              </span>
              <p className="text-3xl font-bold text-slate-900 font-mono mt-1">
                {students.length}
              </p>
              <p className="text-[11px] text-indigo-600 mt-1">
                Verified student identities
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Total Note Downloads
              </span>
              <p className="text-3xl font-bold text-slate-900 font-mono mt-1">
                {totalDownloads.toLocaleString()}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Watermarked copies generated
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Cutoff Benchmark Entries
              </span>
              <p className="text-3xl font-bold text-slate-900 font-mono mt-1">
                {cutoffs.length}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                KCET, NEET, JEE, COMEDK
              </p>
            </div>
          </div>

          {/* Quick Actions & Recent Uploads */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-base text-slate-900">
                  Recently Uploaded Study Materials
                </h3>
                <button
                  onClick={() => setActiveTab('materials')}
                  className="text-xs text-indigo-600 font-semibold hover:underline"
                >
                  View All Materials →
                </button>
              </div>

              <div className="divide-y divide-slate-100">
                {materials.slice(0, 4).map(m => (
                  <div key={m.id} className="py-3.5 flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-1 bg-slate-100 font-bold uppercase rounded text-slate-700">
                        {m.fileFormat}
                      </span>
                      <div>
                        <p className="font-bold text-slate-900">{m.title}</p>
                        <p className="text-slate-500 text-[11px]">
                          {m.subject} • {m.exam} • Uploaded {m.uploadDate}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 font-mono text-slate-600">
                      <span>{m.pages} pgs</span>
                      <span>{m.downloadCount} dl</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Security Status Box */}
            <div className="bg-slate-900 text-slate-300 rounded-2xl p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-white">
                <Lock className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-base">Security Policy Enforced</h3>
              </div>

              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Hidden admin URL portal active</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Right-click disabled in document viewer</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Dynamic diagonal student watermarks</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Access & download IP logging enabled</span>
                </li>
              </ul>

              <button
                onClick={() => {
                  setEditingMaterial(null);
                  setUploadModalOpen(true);
                }}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-xs transition-colors"
              >
                Upload Document Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Manage Study Materials */}
      {activeTab === 'materials' && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-slate-900">
                All Educational Materials ({materials.length})
              </h3>
              <p className="text-xs text-slate-500">
                Edit document metadata, toggle download access, and delete obsolete notes
              </p>
            </div>

            <button
              onClick={() => {
                setEditingMaterial(null);
                setUploadModalOpen(true);
              }}
              className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Add Document</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
                <tr>
                  <th className="px-5 py-3">Format & Title</th>
                  <th className="px-5 py-3">Subject & Exam</th>
                  <th className="px-5 py-3">File Info</th>
                  <th className="px-5 py-3 text-center">Views</th>
                  <th className="px-5 py-3 text-center">Downloads</th>
                  <th className="px-5 py-3 text-center">Download State</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {materials.map(mat => (
                  <tr key={mat.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`px-2 py-0.5 rounded font-bold uppercase text-[10px] ${
                            mat.fileFormat === 'PDF'
                              ? 'bg-rose-50 text-rose-700 border border-rose-200'
                              : 'bg-blue-50 text-blue-700 border border-blue-200'
                          }`}
                        >
                          {mat.fileFormat}
                        </span>
                        <div>
                          <p className="font-bold text-slate-900 line-clamp-1">{mat.title}</p>
                          <p className="text-[11px] text-slate-400 font-mono">ID: {mat.id}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-slate-800">{mat.subject}</p>
                      <p className="text-[11px] text-indigo-600 font-medium">{mat.exam}</p>
                    </td>

                    <td className="px-5 py-3.5 text-slate-500">
                      {mat.pages} pgs • {mat.fileSize}
                    </td>

                    <td className="px-5 py-3.5 text-center font-mono font-semibold">
                      {mat.viewCount}
                    </td>

                    <td className="px-5 py-3.5 text-center font-mono font-semibold text-emerald-700">
                      {mat.downloadCount}
                    </td>

                    <td className="px-5 py-3.5 text-center">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          mat.allowDownload
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-slate-100 text-slate-500 border border-slate-200'
                        }`}
                      >
                        {mat.allowDownload ? 'Enabled' : 'Restricted'}
                      </span>
                    </td>

                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openDocumentViewer(mat)}
                          className="p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                          title="Preview in Protected Viewer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => {
                            setEditingMaterial(mat);
                            setUploadModalOpen(true);
                          }}
                          className="p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                          title="Edit Document Info"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => deleteStudyMaterial(mat.id)}
                          className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Delete Document"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Announcements Management Tab */}
      {activeTab === 'announcements' && <AnnouncementManagement />}

      {/* Tab 3: Student Management */}
      {activeTab === 'students' && <StudentManagement />}

      {/* Tab 4: Security Access Logs */}
      {activeTab === 'logs' && <AccessLogsViewer />}

      {/* Tab 5: Cutoffs Manager */}
      {activeTab === 'cutoffs' && <CutoffsManager />}

      {/* Material Upload / Edit Modal */}
      <MaterialUploadModal
        isOpen={uploadModalOpen}
        onClose={() => {
          setUploadModalOpen(false);
          setEditingMaterial(null);
        }}
        editingMaterial={editingMaterial}
      />
    </div>
  );
};
