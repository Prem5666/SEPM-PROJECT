import React from 'react';
import { useApp } from '../../context/AppContext';
import { GraduationCap, ShieldCheck, Mail, Phone, MapPin, Lock, FileText } from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-white shadow-xs">
                <GraduationCap className="w-5 h-5 text-indigo-400" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-white">
                Edu<span className="text-indigo-400">Predict</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Higher education admissions intelligence and secure academic repository. Correlating student ranks across KCET, NEET UG, JEE Main, and COMEDK with verified historical closing cutoffs.
            </p>
            <div className="flex items-center gap-2 pt-1 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Protected Document Architecture & Dynamic Watermarking</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => navigateTo('home')}
                  className="hover:text-white transition-colors text-left"
                >
                  Overview
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('predictor')}
                  className="hover:text-white transition-colors text-left flex items-center gap-1.5"
                >
                  <span>College Predictor</span>
                  <span className="text-[10px] font-mono text-indigo-400">2025</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('materials')}
                  className="hover:text-white transition-colors text-left"
                >
                  Study Materials Library
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('about')}
                  className="hover:text-white transition-colors text-left"
                >
                  About the Platform
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('contact')}
                  className="hover:text-white transition-colors text-left"
                >
                  Helpdesk & Support
                </button>
              </li>
            </ul>
          </div>

          {/* Examinations Supported */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-4">
              Examinations
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="text-slate-300 font-medium">KCET (Karnataka Engineering)</li>
              <li className="text-slate-300 font-medium">NEET UG (Medical MBBS / BDS)</li>
              <li className="text-slate-300 font-medium">JEE Main (NITs, IIITs, GFTIs)</li>
              <li className="text-slate-300 font-medium">COMEDK UGET (Karnataka Private)</li>
            </ul>
            <div className="mt-4 pt-3 border-t border-slate-900">
              <button
                onClick={() => navigateTo('admin-portal')}
                className="text-xs text-slate-400 hover:text-indigo-400 transition-colors flex items-center gap-1.5"
              >
                <Lock className="w-3 h-3 text-slate-400" />
                <span>Faculty & Admin Terminal</span>
              </button>
            </div>
          </div>

          {/* Helpdesk & Campus Center */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-4">
              Admissions Helpdesk
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                <span>Bengaluru Knowledge Center, Karnataka, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <a href="mailto:support@edupredict.edu" className="hover:text-white transition-colors">
                  support@edupredict.edu
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>+91 80 2345 6789</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-900 text-xs text-slate-400 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>
            © {new Date().getFullYear()} EduPredict Higher Education System. All rights reserved.
          </p>
          <p className="text-center md:text-right max-w-xl text-slate-400">
            <strong className="text-slate-300">Admission Guidance Notice:</strong> Predictions are statistical estimates derived from historical closing cutoffs and counselling benchmarks. Final seat allotment is conducted authoritatively by KEA, MCC, and JoSAA.
          </p>
        </div>
      </div>
    </footer>
  );
};
