import React from 'react';
import { PredictionResult } from '../../types';
import { useApp } from '../../context/AppContext';
import {
  MapPin,
  TrendingUp,
  Bookmark,
  Scale,
  Sparkles,
  ExternalLink,
  Award,
  IndianRupee,
  Briefcase,
  CheckCircle2,
  Building2,
  GraduationCap
} from 'lucide-react';

interface CollegeCardProps {
  result: PredictionResult;
  userRank: number;
}

export const CollegeCard: React.FC<CollegeCardProps> = ({ result, userRank }) => {
  const {
    bookmarkedCollegeIds,
    toggleBookmarkCollege,
    comparedCollegeIds,
    addToCompare,
    removeFromCompare,
    setCompareModalOpen
  } = useApp();

  const { college, cutoffRecord, admissionProbability, probabilityScore, rankDifference, advice } = result;
  const isBookmarked = bookmarkedCollegeIds.includes(college.id);
  const isCompared = comparedCollegeIds.includes(college.id);

  // Calibrated styling for probability tiers
  const tierConfig = {
    'High Chance': {
      barColor: 'bg-emerald-500',
      textColor: 'text-emerald-700',
      subText: 'Comfortably inside historical closing rank',
      badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-200'
    },
    'Moderate Chance': {
      barColor: 'bg-amber-500',
      textColor: 'text-amber-800',
      subText: 'Competitive borderline range for later rounds',
      badgeBg: 'bg-amber-50 text-amber-800 border-amber-200'
    },
    'Low Chance': {
      barColor: 'bg-rose-500',
      textColor: 'text-rose-700',
      subText: 'Aspirational reach option for early preferences',
      badgeBg: 'bg-rose-50 text-rose-800 border-rose-200'
    }
  }[admissionProbability];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:border-slate-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden group">
      <div>
        {/* Top Institutional Eyebrow & Actions */}
        <div className="p-5 pb-3 border-b border-slate-100 flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            {/* Clean Unboxed Metadata */}
            <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500 mb-1 flex-wrap">
              <span className="font-semibold text-slate-700">{college.type}</span>
              <span aria-hidden="true">·</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-slate-400" />
                {college.location}, {college.state}
              </span>
              {college.nirfRank && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-700 font-semibold flex items-center gap-0.5">
                    <Award className="w-3 h-3" />
                    NIRF #{college.nirfRank}
                  </span>
                </>
              )}
            </div>

            {/* College Name */}
            <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors leading-snug">
              {college.name}
            </h3>

            {/* Course / Specialization */}
            <p className="text-xs sm:text-sm font-semibold text-indigo-700 mt-1 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-indigo-500 shrink-0" />
              <span>{cutoffRecord.course}</span>
            </p>
          </div>

          {/* Bookmark & Compare Buttons */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => toggleBookmarkCollege(college.id)}
              className={`p-2 rounded-xl border transition-colors ${
                isBookmarked
                  ? 'bg-indigo-50 border-indigo-200 text-indigo-600'
                  : 'bg-white border-slate-200 text-slate-400 hover:text-indigo-600 hover:bg-slate-50'
              }`}
              title={isBookmarked ? 'Remove from bookmarks' : 'Save to bookmarks'}
            >
              <Bookmark className="w-4 h-4 fill-current" />
            </button>

            <button
              onClick={() => {
                if (isCompared) {
                  removeFromCompare(college.id);
                } else {
                  addToCompare(college.id);
                }
              }}
              className={`p-2 rounded-xl border transition-colors ${
                isCompared
                  ? 'bg-amber-50 border-amber-300 text-amber-700'
                  : 'bg-white border-slate-200 text-slate-400 hover:text-amber-600 hover:bg-slate-50'
              }`}
              title={isCompared ? 'Remove from compare' : 'Add to compare'}
            >
              <Scale className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Probability Meter & Confidence Indicator */}
        <div className="p-5 py-3.5 bg-slate-50/70 border-b border-slate-100">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-bold text-slate-800 flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${tierConfig.barColor}`} />
              <span>{admissionProbability}</span>
            </span>
            <span className="font-mono font-bold text-slate-900">
              {probabilityScore}% Est. Probability
            </span>
          </div>

          {/* Progress Meter Bar */}
          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className={`h-full ${tierConfig.barColor} transition-all duration-500 rounded-full`}
              style={{ width: `${probabilityScore}%` }}
            />
          </div>

          <p className="text-[11px] text-slate-500 mt-1.5 leading-tight">
            {tierConfig.subText}
          </p>
        </div>

        {/* Cutoff & Rank Margin Metrics */}
        <div className="p-5 py-4 grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
              Closing Cutoff
            </span>
            <p className="text-base font-bold font-mono text-slate-900 mt-0.5">
              #{cutoffRecord.cutoffRank.toLocaleString()}
            </p>
            <p className="text-[10px] text-slate-500 mt-0.5">
              {cutoffRecord.counsellingRound} · {cutoffRecord.category}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
              Rank Difference
            </span>
            <p className="text-base font-bold font-mono mt-0.5">
              {rankDifference >= 0 ? (
                <span className="text-emerald-700">+{rankDifference.toLocaleString()}</span>
              ) : (
                <span className="text-rose-600">{rankDifference.toLocaleString()}</span>
              )}
            </p>
            <p className="text-[10px] text-slate-500 mt-0.5">
              {rankDifference >= 0 ? 'Safe safety cushion' : 'Aspirational reach gap'}
            </p>
          </div>
        </div>

        {/* Institutional Financials & Placement Strip */}
        <div className="px-5 pb-4 grid grid-cols-2 gap-3 text-xs border-t border-slate-100 pt-3">
          <div className="flex items-center gap-2">
            <IndianRupee className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-semibold">Annual Tuition</p>
              <p className="font-bold text-slate-800">{cutoffRecord.feesPerYear || 'Government Rates'}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Briefcase className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-semibold">Average Package</p>
              <p className="font-bold text-slate-800">{cutoffRecord.avgPlacementPackage || 'Top Tech Placements'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Advice & Campus Link */}
      <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
        <span className="text-slate-500 truncate max-w-[220px]">
          Quota: <strong className="text-slate-700">{cutoffRecord.quota}</strong>
        </span>

        {college.website && (
          <a
            href={college.website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-600 hover:text-indigo-700 font-semibold flex items-center gap-1 shrink-0"
          >
            <span>Visit College</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>
    </div>
  );
};
