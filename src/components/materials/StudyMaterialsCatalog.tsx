import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StudyMaterial, ExamType, Announcement } from '../../types';
import { MaterialUploadModal } from '../admin/MaterialUploadModal';
import {
  BookOpen,
  Search,
  Download,
  Eye,
  FileText,
  ShieldCheck,
  Filter,
  CheckCircle2,
  Calendar,
  Lock,
  Sparkles,
  ArrowRight,
  Bell,
  Pin,
  ExternalLink,
  UserCheck,
  Plus,
  Edit3,
  Trash2,
  ShieldAlert
} from 'lucide-react';

export const StudyMaterialsCatalog: React.FC = () => {
  const {
    materials,
    announcements,
    openDocumentViewer,
    downloadDocument,
    deleteStudyMaterial,
    currentStudent,
    openAuthModal,
    isAdminLoggedIn,
    navigateTo,
    showToast
  } = useApp();

  const [activeView, setActiveView] = useState<'materials' | 'announcements'>('materials');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedExam, setSelectedExam] = useState<string>('All');
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [selectedFormat, setSelectedFormat] = useState<string>('All');

  // Admin upload/edit modal state
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<StudyMaterial | null>(null);

  // Filtered materials
  const filteredMaterials = materials.filter(mat => {
    const matchSearch =
      !searchQuery ||
      mat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mat.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mat.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mat.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchExam = selectedExam === 'All' || mat.exam === selectedExam;
    const matchSubject = selectedSubject === 'All' || mat.subject === selectedSubject;
    const matchFormat = selectedFormat === 'All' || mat.fileFormat === selectedFormat;

    return matchSearch && matchExam && matchSubject && matchFormat;
  });

  // Filtered announcements
  const filteredAnnouncements = announcements.filter(ann => {
    return (
      !searchQuery ||
      ann.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ann.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ann.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  // Top pinned announcement
  const pinnedAnnouncement = announcements.find(a => a.pinned);

  const handleDeleteMaterial = (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete "${title}"? This cannot be undone.`)) {
      deleteStudyMaterial(id);
      showToast(`Document "${title}" removed.`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header Banner */}
      <div className="mb-6 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold mb-3">
          <BookOpen className="w-4 h-4 text-emerald-600" />
          <span>Module 2: Study Materials & Official Notice Board</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Academic Notes & Study Materials
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600">
          Handcrafted and verified educational study materials in PDF, DOC, and DOCX formats alongside official counseling alerts.
        </p>
      </div>

      {/* Strict Single Administrator Policy Callout */}
      <div className="mb-8 p-4 bg-indigo-50/70 border border-indigo-200 rounded-2xl text-xs text-indigo-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 max-w-4xl mx-auto shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-indigo-600 text-white shrink-0">
            <Lock className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-indigo-950 text-sm">Strict Single-Administrator Governance</span>
              <span className="text-[10px] uppercase font-bold tracking-wider bg-indigo-200/60 text-indigo-800 px-2 py-0.5 rounded-full">
                1 Admin Only
              </span>
            </div>
            <p className="text-indigo-800/90 mt-0.5 text-xs">
              In accordance with SRS Module 2, only the <strong>single authorized administrator</strong> has permission to upload, edit, or remove notes and broadcast announcements. All students and visitors have read and download privileges.
            </p>
          </div>
        </div>

        {!isAdminLoggedIn && (
          <button
            onClick={() => navigateTo('admin-portal')}
            className="px-3 py-1.5 rounded-xl bg-white border border-indigo-300 hover:bg-indigo-600 hover:text-white text-indigo-700 font-semibold text-xs transition-colors shrink-0 flex items-center gap-1.5 shadow-2xs"
            title="Authorized Administrator Authentication (Private Console)"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Admin Sign-In</span>
          </button>
        )}
      </div>

      {/* Administrator Control Bar (Visible exclusively when the authorized Admin is logged in) */}
      {isAdminLoggedIn && (
        <div className="mb-8 p-5 rounded-2xl bg-slate-900 text-white shadow-xl border border-indigo-500/30 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 w-full md:w-auto">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center shrink-0">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-white">Authorized Administrator Session</span>
                <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                  admin@edupredict.edu
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                You are currently signed in as the system's single administrator. You have exclusive authorization to upload notes and post notices.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full md:w-auto justify-end flex-wrap">
            <button
              onClick={() => {
                setEditingMaterial(null);
                setUploadModalOpen(true);
              }}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md shadow-indigo-600/30 transition-all hover:scale-[1.02]"
            >
              <Plus className="w-4 h-4" />
              <span>Upload New Notes (PDF/DOC)</span>
            </button>

            <button
              onClick={() => navigateTo('admin-portal')}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl flex items-center gap-1.5 border border-slate-700 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Full Admin Terminal</span>
            </button>
          </div>
        </div>
      )}

      {/* Pinned Broadcast Banner (From Administrator) */}
      {pinnedAnnouncement && (
        <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white shadow-lg border border-indigo-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-300 shrink-0 mt-0.5 border border-indigo-500/30">
              <Pin className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-400 text-slate-950 px-2 py-0.5 rounded">
                  {pinnedAnnouncement.category}
                </span>
                <span className="text-xs text-slate-400">
                  Published: {pinnedAnnouncement.publishDate} • By: {pinnedAnnouncement.author} (Sole Admin)
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white mt-1">
                {pinnedAnnouncement.title}
              </h3>
              <p className="text-xs text-slate-300 mt-1 max-w-3xl leading-relaxed">
                {pinnedAnnouncement.content}
              </p>
            </div>
          </div>

          {pinnedAnnouncement.attachmentNoteId && (
            <button
              onClick={() => {
                const targetMat = materials.find(m => m.id === pinnedAnnouncement.attachmentNoteId);
                if (targetMat) openDocumentViewer(targetMat);
              }}
              className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors shrink-0 shadow-md"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Read Associated Notes</span>
            </button>
          )}
        </div>
      )}

      {/* Mode Switch Tabs (Notes Catalog vs Notice Board) */}
      <div className="flex items-center justify-center gap-2 mb-6">
        <button
          onClick={() => setActiveView('materials')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
            activeView === 'materials'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Study Materials ({materials.length})</span>
        </button>

        <button
          onClick={() => setActiveView('announcements')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
            activeView === 'announcements'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Bell className="w-4 h-4" />
          <span>Official Announcements ({announcements.length})</span>
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
        </button>
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs mb-8 space-y-4">
        {/* Search bar */}
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
          <input
            type="text"
            placeholder={
              activeView === 'materials'
                ? "Search notes by title, topic (e.g. Electrostatics, Genetics, Calculus), or tags..."
                : "Search admin announcements, counseling alerts, or updates..."
            }
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-300 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-2xs"
          />
        </div>

        {/* Filters applicable for materials */}
        {activeView === 'materials' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                Filter by Exam
              </label>
              <select
                value={selectedExam}
                onChange={e => setSelectedExam(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 bg-white"
              >
                <option value="All">All Competitive Examinations</option>
                <option value="KCET">KCET (Karnataka CET)</option>
                <option value="NEET">NEET UG (Medical)</option>
                <option value="JEE Main">JEE Main (National)</option>
                <option value="COMEDK">COMEDK UGET</option>
                <option value="General">General / Technical</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                Filter by Subject
              </label>
              <select
                value={selectedSubject}
                onChange={e => setSelectedSubject(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 bg-white"
              >
                <option value="All">All Subjects</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Biology">Biology (Botany & Zoology)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                Document Format
              </label>
              <select
                value={selectedFormat}
                onChange={e => setSelectedFormat(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 bg-white"
              >
                <option value="All">All Formats (PDF, DOC, DOCX)</option>
                <option value="PDF">PDF Documents</option>
                <option value="DOCX">DOCX Documents</option>
                <option value="DOC">DOC Documents</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* VIEW 1: Study Materials Cards */}
      {activeView === 'materials' && (
        <div>
          <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
            <p className="text-sm font-semibold text-slate-700">
              Showing <span className="text-indigo-600 font-bold">{filteredMaterials.length}</span> study materials
            </p>

            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Watermarked & Protected Viewer</span>
              </span>

              {isAdminLoggedIn && (
                <button
                  onClick={() => {
                    setEditingMaterial(null);
                    setUploadModalOpen(true);
                  }}
                  className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1 shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Notes</span>
                </button>
              )}
            </div>
          </div>

          {filteredMaterials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMaterials.map(mat => (
                <div
                  key={mat.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden group"
                >
                  <div className="p-6">
                    {/* Format and Subject Badges */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider border ${
                            mat.fileFormat === 'PDF'
                              ? 'bg-rose-50 text-rose-700 border-rose-200'
                              : 'bg-blue-50 text-blue-700 border-blue-200'
                          }`}
                        >
                          {mat.fileFormat}
                        </span>
                        <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
                          {mat.subject}
                        </span>
                      </div>

                      <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full">
                        {mat.exam}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2 leading-snug">
                      {mat.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                      {mat.description}
                    </p>

                    {/* Document Metadata & Uploaded By Tag */}
                    <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-500">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5 text-slate-400" />
                          <span>{mat.pages} Pages • {mat.fileSize}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          <span>{mat.uploadDate}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 text-[11px] text-slate-600 font-medium">
                        <UserCheck className="w-3 h-3 text-emerald-600 shrink-0" />
                        <span>Uploaded by: <strong className="text-slate-800">{mat.uploadedBy || 'Authorized Administrator'}</strong></span>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="mt-3 flex items-center gap-1.5 flex-wrap">
                      {mat.tags.slice(0, 3).map((tag, i) => (
                        <span
                          key={i}
                          className="text-[10px] bg-slate-50 text-slate-600 px-2 py-0.5 rounded border border-slate-200"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1" title="Online views">
                        <Eye className="w-3.5 h-3.5 text-slate-400" />
                        {mat.viewCount.toLocaleString()}
                      </span>
                      <span className="flex items-center gap-1" title="Downloads">
                        <Download className="w-3.5 h-3.5 text-slate-400" />
                        {mat.downloadCount.toLocaleString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Admin-only Edit & Delete buttons */}
                      {isAdminLoggedIn && (
                        <>
                          <button
                            onClick={() => {
                              setEditingMaterial(mat);
                              setUploadModalOpen(true);
                            }}
                            className="p-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 text-xs transition-colors"
                            title="Edit Material (Admin Only)"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteMaterial(mat.id, mat.title)}
                            className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs transition-colors"
                            title="Delete Material (Admin Only)"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}

                      <button
                        onClick={() => openDocumentViewer(mat)}
                        className="px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:border-indigo-500 hover:text-indigo-600 text-xs font-semibold text-slate-700 shadow-2xs flex items-center gap-1.5 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Read Online</span>
                      </button>

                      <button
                        onClick={() => {
                          if (!currentStudent && !isAdminLoggedIn) {
                            openAuthModal('login');
                          } else {
                            downloadDocument(mat);
                          }
                        }}
                        disabled={!mat.allowDownload && !isAdminLoggedIn}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-2xs transition-colors ${
                          mat.allowDownload || isAdminLoggedIn
                            ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                        title={mat.allowDownload ? 'Download licensed copy' : 'Downloads restricted by Administrator'}
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-lg mx-auto">
              <BookOpen className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800">No Study Materials Found</h3>
              <p className="text-xs text-slate-500 mt-1">
                No notes match your current filters. Try selecting "All Subjects" or changing your keyword search.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedExam('All');
                  setSelectedSubject('All');
                  setSelectedFormat('All');
                }}
                className="mt-4 px-4 py-2 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-xl hover:bg-indigo-100"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      )}

      {/* VIEW 2: Official Announcements / Notice Board */}
      {activeView === 'announcements' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-semibold text-slate-700">
              Showing <span className="text-indigo-600 font-bold">{filteredAnnouncements.length}</span> official announcements from the Sole Administrator
            </p>

            <span className="text-xs font-medium text-slate-500">
              All broadcasts published by Authorized Faculty
            </span>
          </div>

          {filteredAnnouncements.length > 0 ? (
            <div className="space-y-4">
              {filteredAnnouncements.map(ann => (
                <div
                  key={ann.id}
                  className={`bg-white rounded-2xl border p-6 shadow-xs hover:border-slate-300 transition-all ${
                    ann.pinned ? 'border-indigo-300 ring-2 ring-indigo-50' : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3 mb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      {ann.pinned && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 flex items-center gap-1 border border-amber-200">
                          <Pin className="w-3 h-3" />
                          Pinned
                        </span>
                      )}
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                        {ann.category}
                      </span>
                      {ann.relatedExam && (
                        <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                          {ann.relatedExam}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{ann.publishDate}</span>
                      <span>•</span>
                      <span className="font-medium text-slate-700">{ann.author} (Sole Admin)</span>
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    {ann.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    {ann.content}
                  </p>

                  {ann.attachmentNoteId && (
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs text-slate-500">
                        Attached Resource Available
                      </span>
                      <button
                        onClick={() => {
                          const targetMat = materials.find(m => m.id === ann.attachmentNoteId);
                          if (targetMat) openDocumentViewer(targetMat);
                        }}
                        className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Open Document in Protected Viewer</span>
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-lg mx-auto">
              <Bell className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800">No Announcements Found</h3>
              <p className="text-xs text-slate-500 mt-1">
                No broadcasts match your search terms.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Admin Upload / Edit Material Modal */}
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
