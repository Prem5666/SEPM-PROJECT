import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Announcement, ExamType } from '../../types';
import {
  Bell,
  Plus,
  Pin,
  Trash2,
  Edit3,
  Calendar,
  Sparkles,
  CheckCircle2,
  X,
  FileText
} from 'lucide-react';

export const AnnouncementManagement: React.FC = () => {
  const { announcements, addAnnouncement, updateAnnouncement, deleteAnnouncement, materials } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingAnn, setEditingAnn] = useState<Announcement | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Announcement['category']>('Counseling Alert');
  const [content, setContent] = useState('');
  const [pinned, setPinned] = useState(false);
  const [relatedExam, setRelatedExam] = useState<ExamType | 'All'>('All');
  const [attachmentNoteId, setAttachmentNoteId] = useState<string>('');

  const handleOpenCreate = () => {
    setEditingAnn(null);
    setTitle('');
    setCategory('Counseling Alert');
    setContent('');
    setPinned(false);
    setRelatedExam('All');
    setAttachmentNoteId('');
    setModalOpen(true);
  };

  const handleOpenEdit = (ann: Announcement) => {
    setEditingAnn(ann);
    setTitle(ann.title);
    setCategory(ann.category);
    setContent(ann.content);
    setPinned(ann.pinned);
    setRelatedExam(ann.relatedExam || 'All');
    setAttachmentNoteId(ann.attachmentNoteId || '');
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingAnn) {
      updateAnnouncement(editingAnn.id, {
        title,
        category,
        content,
        pinned,
        relatedExam,
        attachmentNoteId: attachmentNoteId || undefined
      });
    } else {
      addAnnouncement({
        title,
        category,
        content,
        pinned,
        relatedExam,
        attachmentNoteId: attachmentNoteId || undefined
      });
    }
    setModalOpen(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
      <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-base text-slate-900">
              Official Announcements & Notice Board ({announcements.length})
            </h3>
            <span className="text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded-full">
              Admin Exclusive Broadcast
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Only the authorized administrator is permitted to publish and broadcast counseling alerts and updates
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-2xs self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Post New Announcement</span>
        </button>
      </div>

      <div className="divide-y divide-slate-100">
        {announcements.map(ann => (
          <div key={ann.id} className="p-5 hover:bg-slate-50/60 transition-colors space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                {ann.pinned && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 flex items-center gap-1 border border-amber-200">
                    <Pin className="w-3 h-3" />
                    Pinned
                  </span>
                )}
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {ann.category}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  Exam: {ann.relatedExam || 'All'}
                </span>
                <span className="text-slate-300">•</span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {ann.publishDate}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => updateAnnouncement(ann.id, { pinned: !ann.pinned })}
                  className={`p-1.5 rounded-lg border text-xs font-medium flex items-center gap-1 transition-colors ${
                    ann.pinned
                      ? 'bg-amber-50 text-amber-700 border-amber-200'
                      : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                  }`}
                  title={ann.pinned ? 'Unpin from top' : 'Pin to top of page'}
                >
                  <Pin className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{ann.pinned ? 'Pinned' : 'Pin'}</span>
                </button>

                <button
                  onClick={() => handleOpenEdit(ann)}
                  className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-indigo-600 hover:bg-slate-50 transition-colors"
                  title="Edit Announcement"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => deleteAnnouncement(ann.id)}
                  className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  title="Delete Announcement"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <h4 className="text-sm sm:text-base font-bold text-slate-900">
              {ann.title}
            </h4>

            <p className="text-xs text-slate-600 leading-relaxed max-w-4xl">
              {ann.content}
            </p>

            <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400">
              <span>Author: <strong className="text-slate-600">{ann.author}</strong></span>
              {ann.attachmentNoteId && (
                <span className="text-indigo-600 font-medium">
                  Linked to note: {ann.attachmentNoteId}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal for Creating / Editing Announcement */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-900 text-white">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-indigo-400" />
                <h4 className="font-bold text-sm sm:text-base">
                  {editingAnn ? 'Edit Official Announcement' : 'Post Official Announcement'}
                </h4>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-3.5 text-xs sm:text-sm">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Announcement Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. KCET 2026 Round 1 Choice Filling Advisory"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
                  >
                    <option value="Counseling Alert">Counseling Alert</option>
                    <option value="New Notes Released">New Notes Released</option>
                    <option value="Exam Update">Exam Update</option>
                    <option value="Cutoff Trend">Cutoff Trend</option>
                    <option value="Important Notice">Important Notice</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Target Exam</label>
                  <select
                    value={relatedExam}
                    onChange={e => setRelatedExam(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
                  >
                    <option value="All">All Examinations</option>
                    <option value="KCET">KCET</option>
                    <option value="NEET">NEET</option>
                    <option value="JEE Main">JEE Main</option>
                    <option value="COMEDK">COMEDK</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Detailed Content *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Official details, instructions, or advisories for students..."
                  value={content}
                  onChange={e => setContent(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs leading-relaxed focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Link to Study Note (Optional)</label>
                <select
                  value={attachmentNoteId}
                  onChange={e => setAttachmentNoteId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
                >
                  <option value="">No Linked Note</option>
                  {materials.map(m => (
                    <option key={m.id} value={m.id}>
                      {m.title} ({m.subject})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div>
                  <p className="font-bold text-xs text-slate-800">Pin to Top Banner</p>
                  <p className="text-[11px] text-slate-500">Highlighted prominently on website notices</p>
                </div>
                <input
                  type="checkbox"
                  checked={pinned}
                  onChange={e => setPinned(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-xs"
                >
                  {editingAnn ? 'Update Announcement' : 'Publish Announcement'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
