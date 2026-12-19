import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  GraduationCap,
  Target,
  ShieldCheck,
  Award,
  BookOpen,
  Compass,
  CheckCircle2,
  Users
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
          About EduPredict • SRS v1.0
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
          Pioneering College Prediction & Secure Knowledge Dissemination
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
          EduPredict is a centralized educational platform built to bridge the critical gap between competitive examination results and optimal college admission choices.
        </p>
      </div>

      {/* Two Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-xs space-y-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Compass className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Module 1: College Prediction System</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            During counselling, students frequently struggle with uncertainty regarding closing ranks and reservation quotas. EduPredict provides rank-calibrated probability forecasts across KCET, NEET, JEE Main, and COMEDK based on historical multi-round cutoff datasets.
          </p>
          <ul className="space-y-2 text-xs text-slate-600 pt-2">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Multi-round historical cutoff data (Round 1, 2, Mop-Up)</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Exact state & national category reservations (GM, 2A, 3B, SC, ST, EWS)</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Probability categorization: High, Moderate, and Low Chance</span>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-xs space-y-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Module 2: Study Materials Management</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Academic notes and formula compilations are uploaded and organized exclusively by authorized educational faculty. Students can access, read in-browser with document protections, and download watermarked educational copies.
          </p>
          <ul className="space-y-2 text-xs text-slate-600 pt-2">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Curated in PDF, DOC, and DOCX formats</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Dynamic diagonal student watermarks for copyright enforcement</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Full audit trails of document views and downloads</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Mission & Values */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl">
        <h3 className="text-xl font-bold mb-4">Project Objectives & Vision</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-slate-300">
          <div>
            <h4 className="font-bold text-white text-sm mb-1">Empowering Aspirants</h4>
            <p>Removing ambiguity during high-stakes counseling sessions through transparent, data-driven allotment estimates.</p>
          </div>
          <div>
            <h4 className="font-bold text-white text-sm mb-1">Centralized Materials</h4>
            <p>Bringing high-yield formulas, short notes, and previous-year question solutions under one trusted repository.</p>
          </div>
          <div>
            <h4 className="font-bold text-white text-sm mb-1">Security & Integrity</h4>
            <p>Protecting intellectual property through isolated admin portals, access auditing, and personalized watermarking.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
