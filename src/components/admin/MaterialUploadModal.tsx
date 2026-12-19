import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { StudyMaterial, ExamType } from '../../types';
import { X, UploadCloud, FileText, CheckCircle2, AlertCircle } from 'lucide-react';

interface MaterialUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingMaterial?: StudyMaterial | null;
}

export const MaterialUploadModal: React.FC<MaterialUploadModalProps> = ({
  isOpen,
  onClose,
  editingMaterial
}) => {
  const { addStudyMaterial, updateStudyMaterial } = useApp();

  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Physics');
  const [exam, setExam] = useState<ExamType | 'General'>('KCET');
  const [category, setCategory] = useState<StudyMaterial['category']>('Formula Sheet');
  const [description, setDescription] = useState('');
  const [fileFormat, setFileFormat] = useState<'PDF' | 'DOC' | 'DOCX'>('PDF');
  const [fileSize, setFileSize] = useState('3.5 MB');
  const [pages, setPages] = useState<number>(3);
  const [allowDownload, setAllowDownload] = useState<boolean>(true);
  const [tagsString, setTagsString] = useState('Formula, Revision, Solved');
  const [uploadedBy, setUploadedBy] = useState('Admin (Authorized Faculty)');
  const [rawTextContent, setRawTextContent] = useState('');

  useEffect(() => {
    if (editingMaterial) {
      setTitle(editingMaterial.title);
      setSubject(editingMaterial.subject);
      setExam(editingMaterial.exam);
      setCategory(editingMaterial.category);
      setDescription(editingMaterial.description);
      setFileFormat(editingMaterial.fileFormat);
      setFileSize(editingMaterial.fileSize);
      setPages(editingMaterial.pages);
      setAllowDownload(editingMaterial.allowDownload);
      setTagsString(editingMaterial.tags.join(', '));
      setUploadedBy(editingMaterial.uploadedBy);
      setRawTextContent(editingMaterial.contentPages?.join('\n\n') || '');
    } else {
      setTitle('');
      setSubject('Physics');
      setExam('KCET');
      setCategory('Formula Sheet');
      setDescription('');
      setFileFormat('PDF');
      setFileSize('4.2 MB');
      setPages(3);
      setAllowDownload(true);
      setTagsString('Formula, High-Yield, Notes');
      setUploadedBy('Admin (Authorized Faculty)');
      setRawTextContent(
        '# SAMPLE ACADEMIC LECTURE NOTES\n\n### Core Theoretical Principles\nFundamental equations and critical derivations for competitive examination excellence.\n\n* High-probability exam question patterns.\n* Step-by-step shortcuts and memory aids.'
      );
    }
  }, [editingMaterial, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tags = tagsString.split(',').map(t => t.trim()).filter(Boolean);
    const contentPages = rawTextContent ? rawTextContent.split('\n\n--- [PAGE BREAK] ---\n\n') : [rawTextContent];

    if (editingMaterial) {
      updateStudyMaterial(editingMaterial.id, {
        title,
        subject,
        exam,
        category,
        description,
        fileFormat,
        fileSize,
        pages,
        allowDownload,
        tags,
        uploadedBy,
        contentPages: contentPages.length > 0 ? contentPages : editingMaterial.contentPages
      });
    } else {
      const fileName = `${title.replace(/[^a-zA-Z0-9]/g, '_')}_2026.${fileFormat.toLowerCase()}`;
      addStudyMaterial({
        title,
        subject,
        exam,
        category,
        description,
        fileName,
        fileFormat,
        fileSize,
        pages,
        allowDownload,
        tags,
        uploadedBy,
        contentPages: contentPages.length > 0 ? contentPages : [rawTextContent]
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <UploadCloud className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base">
                {editingMaterial ? 'Edit Study Material' : 'Upload Educational Document (Admin)'}
              </h3>
              <p className="text-xs text-slate-400">
                Single Authorized Administrator Portal • Supports PDF, DOC & DOCX
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm flex-1">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Document Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Modern Physics & Optics Rapid Formula Sheet"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Subject *</label>
              <select
                value={subject}
                onChange={e => setSubject(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
              >
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Biology">Biology</option>
                <option value="Computer Science">Computer Science</option>
                <option value="General Engineering">General Engineering</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Examination *</label>
              <select
                value={exam}
                onChange={e => setExam(e.target.value as ExamType)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
              >
                <option value="KCET">KCET</option>
                <option value="NEET">NEET UG</option>
                <option value="JEE Main">JEE Main</option>
                <option value="COMEDK">COMEDK</option>
                <option value="General">General / All</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Format *</label>
              <select
                value={fileFormat}
                onChange={e => setFileFormat(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
              >
                <option value="PDF">PDF (.pdf)</option>
                <option value="DOCX">DOCX (.docx)</option>
                <option value="DOC">DOC (.doc)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Category *</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
              >
                <option value="Formula Sheet">Formula Sheet</option>
                <option value="Comprehensive Notes">Comprehensive Notes</option>
                <option value="Previous Year Questions">Previous Year Questions</option>
                <option value="Revision Handbook">Revision Handbook</option>
                <option value="Short Notes">Short Notes</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Page Count</label>
              <input
                type="number"
                min="1"
                value={pages}
                onChange={e => setPages(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-300"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">File Size</label>
              <input
                type="text"
                value={fileSize}
                onChange={e => setFileSize(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Description *</label>
            <textarea
              rows={2}
              required
              placeholder="Detailed description of topics, formulas and problem types covered..."
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Document Text Content (Protected In-Browser Reader)
            </label>
            <textarea
              rows={4}
              placeholder="Paste Markdown or notes content here for students to read online in the protected watermarked viewer..."
              value={rawTextContent}
              onChange={e => setRawTextContent(e.target.value)}
              className="w-full px-3 py-2 text-xs font-mono rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Tags (comma separated)</label>
              <input
                type="text"
                value={tagsString}
                onChange={e => setTagsString(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Uploaded By / Author</label>
              <input
                type="text"
                value={uploadedBy}
                onChange={e => setUploadedBy(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300"
              />
            </div>
          </div>

          {/* Download Permission Toggle */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <p className="font-bold text-slate-900 text-xs">Allow Student Downloads</p>
              <p className="text-[11px] text-slate-500">
                When enabled, authenticated students can download watermarked file copies.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={allowDownload}
                onChange={e => setAllowDownload(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-300 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-xs"
            >
              {editingMaterial ? 'Save Changes' : 'Upload & Publish Note'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
