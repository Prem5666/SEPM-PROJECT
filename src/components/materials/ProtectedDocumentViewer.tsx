import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  X,
  Download,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  AlertTriangle,
  FileText,
  User,
  Clock,
  Eye,
  Lock
} from 'lucide-react';

export const ProtectedDocumentViewer: React.FC = () => {
  const { activeDocument, closeDocumentViewer, currentStudent, downloadDocument, showToast } = useApp();

  const [currentPageNum, setCurrentPageNum] = useState<number>(1);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [securityWarning, setSecurityWarning] = useState<string | null>(null);

  // Reset page when document changes
  useEffect(() => {
    setCurrentPageNum(1);
    setZoomLevel(100);
  }, [activeDocument]);

  if (!activeDocument) return null;

  const totalPages = activeDocument.contentPages?.length || activeDocument.pages || 1;
  const currentPageContent = activeDocument.contentPages?.[currentPageNum - 1] || 'No preview page available.';

  // Security measure 1: Disable right-click in protected viewer
  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    triggerSecurityNotice('Right-click is disabled to protect educational intellectual property.');
  };

  // Security measure 2: Restrict copy / cut keyboard shortcuts
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'C' || e.key === 'p' || e.key === 'P' || e.key === 's' || e.key === 'S')) {
      e.preventDefault();
      triggerSecurityNotice(`Action (Ctrl+${e.key.toUpperCase()}) is disabled by EduPredict security policy.`);
    }
  };

  const triggerSecurityNotice = (msg: string) => {
    setSecurityWarning(msg);
    showToast(`⚠️ ${msg}`);
    setTimeout(() => {
      setSecurityWarning(null);
    }, 3500);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  };

  // Student watermark text
  const studentIdentifier = currentStudent
    ? `${currentStudent.fullName} (${currentStudent.email}) • ID: ${currentStudent.id}`
    : 'Authorized Guest Session';
  const timestamp = new Date().toLocaleString();

  return (
    <div
      onContextMenu={handleContextMenu}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className="fixed inset-0 z-50 flex flex-col bg-slate-950/90 backdrop-blur-md select-none prevent-select outline-hidden animate-in fade-in duration-200"
    >
      {/* Header Toolbar */}
      <div className="bg-slate-900 border-b border-slate-800 px-4 py-3 flex items-center justify-between text-white shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs uppercase shrink-0 border border-indigo-500/30">
            {activeDocument.fileFormat}
          </div>
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-semibold truncate text-white">
              {activeDocument.title}
            </h2>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="text-indigo-400 font-medium">{activeDocument.subject}</span>
              <span>•</span>
              <span>{activeDocument.exam}</span>
              <span>•</span>
              <span className="flex items-center gap-1 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                Protected Viewer
              </span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          {/* Zoom controls */}
          <div className="hidden sm:flex items-center gap-1 bg-slate-800/80 rounded-lg p-1 border border-slate-700">
            <button
              onClick={() => setZoomLevel(prev => Math.max(75, prev - 15))}
              disabled={zoomLevel <= 75}
              className="p-1 rounded hover:bg-slate-700 text-slate-300 disabled:opacity-30"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono px-1.5 text-slate-300 min-w-[42px] text-center">
              {zoomLevel}%
            </span>
            <button
              onClick={() => setZoomLevel(prev => Math.min(150, prev + 15))}
              disabled={zoomLevel >= 150}
              className="p-1 rounded hover:bg-slate-700 text-slate-300 disabled:opacity-30"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          {/* Fullscreen toggle */}
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors hidden sm:block"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* Download button */}
          <button
            onClick={() => downloadDocument(activeDocument)}
            disabled={!activeDocument.allowDownload}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeDocument.allowDownload
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-xs'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
            title={activeDocument.allowDownload ? 'Download authenticated copy' : 'Downloads restricted by administrator'}
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
            <span className="text-[10px] opacity-75 hidden md:inline">({activeDocument.fileSize})</span>
          </button>

          {/* Close Viewer */}
          <button
            onClick={closeDocumentViewer}
            className="p-2 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white transition-colors ml-1"
            title="Close Viewer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Security alert banner if triggered */}
      {securityWarning && (
        <div className="bg-amber-500 text-slate-950 px-4 py-2 text-xs font-semibold flex items-center justify-center gap-2 animate-in slide-in-from-top duration-150 shrink-0">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{securityWarning}</span>
        </div>
      )}

      {/* Viewer Workspace */}
      <div className="flex-1 overflow-auto p-4 sm:p-8 flex justify-center items-start bg-slate-950/70 relative">
        {/* Document Page Canvas Container */}
        <div
          style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center' }}
          className="transition-transform duration-150 ease-out max-w-3xl w-full bg-white text-slate-900 rounded-lg shadow-2xl overflow-hidden relative border border-slate-200 select-none protected-viewer"
        >
          {/* Header Bar within Document */}
          <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex items-center justify-between text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <span className="font-bold text-indigo-700 tracking-wider uppercase">EduPredict Academic Repository</span>
              <span>•</span>
              <span className="text-slate-600 font-medium">Verified by Subject Expert</span>
            </div>
            <div className="flex items-center gap-3 font-mono">
              <span>Doc ID: {activeDocument.id}</span>
              <span>•</span>
              <span>Page {currentPageNum} of {totalPages}</span>
            </div>
          </div>

          {/* Document Content Rendering */}
          <div className="p-8 sm:p-12 min-h-[780px] prose prose-slate max-w-none relative z-10 font-sans text-slate-800 leading-relaxed">
            {currentPageContent.split('\n\n').map((paragraph, idx) => {
              // Section Header
              if (paragraph.startsWith('# ')) {
                return (
                  <h1 key={idx} className="text-2xl font-bold text-slate-900 pb-3 border-b border-slate-200 mb-6 text-indigo-950">
                    {paragraph.replace('# ', '')}
                  </h1>
                );
              }
              // Sub header
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={idx} className="text-lg font-bold text-indigo-900 mt-6 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-600 inline-block" />
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              // Formula block
              if (paragraph.includes('$$')) {
                return (
                  <div key={idx} className="my-4 p-4 rounded-xl bg-slate-50 border border-indigo-100 font-mono text-center text-sm sm:text-base text-indigo-950 overflow-x-auto shadow-inner">
                    {paragraph}
                  </div>
                );
              }
              // Bullet lists
              if (paragraph.startsWith('* ') || paragraph.startsWith('- ')) {
                const items = paragraph.split('\n');
                return (
                  <ul key={idx} className="my-3 space-y-1.5 list-disc list-inside text-sm sm:text-base text-slate-700">
                    {items.map((item, itemIdx) => (
                      <li key={itemIdx} className="leading-relaxed">
                        {item.replace(/^[*|-]\s*/, '')}
                      </li>
                    ))}
                  </ul>
                );
              }
              // Normal text
              return (
                <p key={idx} className="my-3 text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
                  {paragraph}
                </p>
              );
            })}

            {/* End of Page Note */}
            <div className="mt-12 pt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>{activeDocument.title}</span>
              <span>EduPredict Verified Study Material</span>
            </div>
          </div>

          {/* DYNAMIC SECURITY WATERMARK OVERLAY (SRS Section 6 requirement) */}
          <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden flex flex-col justify-around opacity-15">
            {[0, 1, 2, 3, 4].map(rowIndex => (
              <div
                key={rowIndex}
                className="transform -rotate-25 whitespace-nowrap text-slate-900 font-black tracking-widest uppercase text-xs sm:text-sm py-8 select-none"
                style={{ letterSpacing: '0.25em' }}
              >
                EDUPREDICT SECURE VIEW • LICENSED TO: {studentIdentifier} • {timestamp} • DO NOT REDISTRIBUTE • IP TRACKED
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Navigation Bar */}
      <div className="bg-slate-900 border-t border-slate-800 px-4 py-3 flex items-center justify-between text-white shrink-0">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <User className="w-3.5 h-3.5 text-indigo-400" />
          <span className="hidden sm:inline">Active Reader:</span>
          <span className="font-semibold text-slate-200 truncate max-w-[160px] sm:max-w-none">
            {currentStudent?.fullName || 'Guest Student'}
          </span>
          <span className="hidden md:inline">•</span>
          <span className="hidden md:flex items-center gap-1 text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            Session logged
          </span>
        </div>

        {/* Page Switcher */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPageNum(prev => Math.max(1, prev - 1))}
            disabled={currentPageNum === 1}
            className="p-1.5 sm:px-3 sm:py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 disabled:opacity-30 disabled:hover:bg-slate-800 flex items-center gap-1 text-xs font-medium transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Previous</span>
          </button>

          <span className="text-xs font-medium text-slate-300 px-2">
            Page <strong className="text-white font-bold">{currentPageNum}</strong> of {totalPages}
          </span>

          <button
            onClick={() => setCurrentPageNum(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPageNum === totalPages}
            className="p-1.5 sm:px-3 sm:py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 disabled:opacity-30 disabled:hover:bg-slate-800 flex items-center gap-1 text-xs font-medium transition-colors"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Security badge */}
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-950/40 px-2.5 py-1 rounded-full border border-emerald-800/60">
          <Lock className="w-3 h-3" />
          <span>DRM Watermarked</span>
        </div>
      </div>
    </div>
  );
};
