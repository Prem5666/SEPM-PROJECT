import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, Scale, Award, MapPin, IndianRupee, Briefcase, CheckCircle2, Trash2 } from 'lucide-react';

export const CollegeComparisonModal: React.FC = () => {
  const {
    compareModalOpen,
    setCompareModalOpen,
    comparedCollegeIds,
    removeFromCompare,
    clearCompare,
    colleges,
    cutoffs
  } = useApp();

  if (!compareModalOpen || comparedCollegeIds.length === 0) return null;

  const selectedColleges = colleges.filter(c => comparedCollegeIds.includes(c.id));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-5xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Side-by-Side College Comparison
              </h3>
              <p className="text-xs text-slate-500">
                Comparing {selectedColleges.length} selected institutions
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={clearCompare}
              className="text-xs text-rose-600 hover:text-rose-700 font-medium px-2 py-1 rounded hover:bg-rose-50 transition-colors"
            >
              Clear All
            </button>
            <button
              onClick={() => setCompareModalOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Comparison Table / Grid */}
        <div className="p-6 overflow-x-auto flex-1">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 min-w-[640px]">
            {selectedColleges.map(col => {
              const colCutoffs = cutoffs.filter(c => c.collegeId === col.id);
              const sampleCutoff = colCutoffs[0];

              return (
                <div
                  key={col.id}
                  className="bg-slate-50 rounded-xl border border-slate-200 p-5 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded">
                          {col.type}
                        </span>
                        <h4 className="font-bold text-slate-900 text-base mt-1.5">
                          {col.name}
                        </h4>
                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5" />
                          {col.location}, {col.state}
                        </p>
                      </div>

                      <button
                        onClick={() => removeFromCompare(col.id)}
                        className="text-slate-400 hover:text-rose-600 p-1 transition-colors"
                        title="Remove from comparison"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Key Attributes */}
                    <div className="space-y-2.5 text-xs text-slate-700 pt-2 border-t border-slate-200">
                      <div className="flex justify-between py-1 border-b border-slate-200/60">
                        <span className="text-slate-500 font-medium">NIRF Ranking</span>
                        <span className="font-bold text-amber-600">
                          {col.nirfRank ? `#${col.nirfRank}` : 'Top 150'}
                        </span>
                      </div>

                      <div className="flex justify-between py-1 border-b border-slate-200/60">
                        <span className="text-slate-500 font-medium">Rating</span>
                        <span className="font-bold text-slate-900">⭐ {col.rating} / 5.0</span>
                      </div>

                      <div className="flex justify-between py-1 border-b border-slate-200/60">
                        <span className="text-slate-500 font-medium">Established</span>
                        <span className="font-semibold text-slate-800">{col.established}</span>
                      </div>

                      <div className="flex justify-between py-1 border-b border-slate-200/60">
                        <span className="text-slate-500 font-medium">Accreditation</span>
                        <span className="font-semibold text-slate-800">{col.accredited}</span>
                      </div>

                      <div className="flex justify-between py-1 border-b border-slate-200/60">
                        <span className="text-slate-500 font-medium">Annual Fees</span>
                        <span className="font-bold text-emerald-700">
                          {sampleCutoff?.feesPerYear || 'Government Rates'}
                        </span>
                      </div>

                      <div className="flex justify-between py-1 border-b border-slate-200/60">
                        <span className="text-slate-500 font-medium">Avg Placement</span>
                        <span className="font-bold text-indigo-700">
                          {sampleCutoff?.avgPlacementPackage || '₹10+ LPA'}
                        </span>
                      </div>

                      <div className="flex justify-between py-1 border-b border-slate-200/60">
                        <span className="text-slate-500 font-medium">Highest Package</span>
                        <span className="font-bold text-slate-900">
                          {sampleCutoff?.highestPackage || '₹40+ LPA'}
                        </span>
                      </div>
                    </div>

                    {/* Highlights */}
                    <div className="pt-2">
                      <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                        Key Advantages
                      </p>
                      <ul className="space-y-1 text-xs text-slate-600">
                        {col.highlights.map((hl, i) => (
                          <li key={i} className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <a
                    href={col.website}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 w-full py-2 px-3 text-center rounded-lg bg-white border border-slate-300 hover:border-indigo-500 hover:text-indigo-600 font-semibold text-xs text-slate-700 transition-colors shadow-2xs block"
                  >
                    Visit Official Portal
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
          <span>Tip: Add up to 3 colleges from prediction results to compare side-by-side.</span>
          <button
            onClick={() => setCompareModalOpen(false)}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold transition-colors"
          >
            Close Comparison
          </button>
        </div>
      </div>
    </div>
  );
};
