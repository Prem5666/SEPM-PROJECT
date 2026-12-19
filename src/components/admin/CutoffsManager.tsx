import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CutoffRecord, ExamType } from '../../types';
import { Plus, Trash2, Search, Filter, Database, CheckCircle2 } from 'lucide-react';

export const CutoffsManager: React.FC = () => {
  const { cutoffs, addCutoffRecord, deleteCutoffRecord, colleges } = useApp();

  const [selectedExam, setSelectedExam] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  // New Cutoff form state
  const [collegeId, setCollegeId] = useState(colleges[0]?.id || 'rvce-blr');
  const [exam, setExam] = useState<ExamType>('KCET');
  const [course, setCourse] = useState('Computer Science and Engineering');
  const [category, setCategory] = useState('GM');
  const [counsellingRound, setCounsellingRound] = useState<'Round 1' | 'Round 2' | 'Mop-Up Round'>('Round 1');
  const [cutoffRank, setCutoffRank] = useState<number>(1850);
  const [quota, setQuota] = useState('Home State (KEA)');
  const [feesPerYear, setFeesPerYear] = useState('₹98,500');
  const [avgPlacementPackage, setAvgPlacementPackage] = useState('₹12.5 LPA');

  const filteredCutoffs = cutoffs.filter(c => {
    const matchExam = selectedExam === 'All' || c.exam === selectedExam;
    const matchSearch =
      c.collegeName.toLowerCase().includes(search.toLowerCase()) ||
      c.course.toLowerCase().includes(search.toLowerCase()) ||
      c.category.toLowerCase().includes(search.toLowerCase());
    return matchExam && matchSearch;
  });

  const handleAddCutoff = (e: React.FormEvent) => {
    e.preventDefault();
    const college = colleges.find(c => c.id === collegeId);
    if (!college) return;

    addCutoffRecord({
      collegeId,
      collegeName: college.name,
      exam,
      course,
      category,
      admissionYear: 2025,
      counsellingRound,
      cutoffRank,
      quota,
      feesPerYear,
      avgPlacementPackage
    });

    setModalOpen(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
      {/* Header */}
      <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
            <Database className="w-4 h-4 text-indigo-600" />
            Historical Cutoff Database ({cutoffs.length} records)
          </h3>
          <p className="text-xs text-slate-500">
            Official cutoff closing ranks powering the rank prediction algorithm
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Exam Filter */}
          <select
            value={selectedExam}
            onChange={e => setSelectedExam(e.target.value)}
            className="px-2.5 py-1.5 text-xs rounded-xl border border-slate-300 bg-white"
          >
            <option value="All">All Exams</option>
            <option value="KCET">KCET</option>
            <option value="NEET">NEET</option>
            <option value="JEE Main">JEE Main</option>
            <option value="COMEDK">COMEDK</option>
          </select>

          <input
            type="text"
            placeholder="Search cutoff..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="px-3 py-1.5 text-xs rounded-xl border border-slate-300 w-36 sm:w-48"
          />

          <button
            onClick={() => setModalOpen(true)}
            className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-2xs shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Benchmark</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-700">
          <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
            <tr>
              <th className="px-5 py-3">College & Exam</th>
              <th className="px-5 py-3">Course / Branch</th>
              <th className="px-5 py-3">Category</th>
              <th className="px-5 py-3">Round</th>
              <th className="px-5 py-3 text-right">Closing Cutoff Rank</th>
              <th className="px-5 py-3">Fees & Placement</th>
              <th className="px-5 py-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredCutoffs.map(record => (
              <tr key={record.id} className="hover:bg-slate-50/70 transition-colors">
                <td className="px-5 py-3">
                  <p className="font-bold text-slate-900">{record.collegeName}</p>
                  <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-1.5 py-0.2 rounded">
                    {record.exam}
                  </span>
                </td>

                <td className="px-5 py-3 font-medium text-slate-800">
                  {record.course}
                </td>

                <td className="px-5 py-3">
                  <span className="px-2 py-0.5 rounded bg-slate-100 font-semibold text-slate-700">
                    {record.category}
                  </span>
                </td>

                <td className="px-5 py-3 text-slate-600">
                  {record.counsellingRound}
                </td>

                <td className="px-5 py-3 text-right font-mono font-bold text-indigo-600 text-sm">
                  #{record.cutoffRank.toLocaleString()}
                </td>

                <td className="px-5 py-3 text-slate-600">
                  <p>{record.feesPerYear}/yr</p>
                  <p className="text-[11px] text-slate-400">Avg: {record.avgPlacementPackage}</p>
                </td>

                <td className="px-5 py-3 text-center">
                  <button
                    onClick={() => deleteCutoffRecord(record.id)}
                    className="text-slate-400 hover:text-rose-600 p-1 rounded hover:bg-rose-50 transition-colors"
                    title="Delete record"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Cutoff Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full p-6">
            <h4 className="font-bold text-slate-900 text-base mb-4">Add Historical Cutoff Record</h4>
            <form onSubmit={handleAddCutoff} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold mb-1">Select College</label>
                <select
                  value={collegeId}
                  onChange={e => setCollegeId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300"
                >
                  {colleges.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.location})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Exam</label>
                  <select
                    value={exam}
                    onChange={e => setExam(e.target.value as ExamType)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  >
                    <option value="KCET">KCET</option>
                    <option value="NEET">NEET</option>
                    <option value="JEE Main">JEE Main</option>
                    <option value="COMEDK">COMEDK</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Category</label>
                  <input
                    type="text"
                    required
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Course / Branch</label>
                <input
                  type="text"
                  required
                  value={course}
                  onChange={e => setCourse(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Closing Cutoff Rank</label>
                  <input
                    type="number"
                    required
                    value={cutoffRank}
                    onChange={e => setCutoffRank(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Counselling Round</label>
                  <select
                    value={counsellingRound}
                    onChange={e => setCounsellingRound(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  >
                    <option value="Round 1">Round 1</option>
                    <option value="Round 2">Round 2</option>
                    <option value="Mop-Up Round">Mop-Up Round</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Annual Fees</label>
                  <input
                    type="text"
                    value={feesPerYear}
                    onChange={e => setFeesPerYear(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Average Placement</label>
                  <input
                    type="text"
                    value={avgPlacementPackage}
                    onChange={e => setAvgPlacementPackage(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-3.5 py-2 rounded-xl border border-slate-300 text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold"
                >
                  Save Cutoff Benchmark
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
