import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, User, ShieldCheck, Mail, Phone, Calendar, Compass, Download } from 'lucide-react';

export const StudentManagement: React.FC = () => {
  const { students } = useApp();
  const [search, setSearch] = useState('');

  const filtered = students.filter(
    s =>
      s.fullName.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      s.mobileNumber.includes(search)
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
      <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-base text-slate-900">
            Registered Student Accounts ({students.length})
          </h3>
          <p className="text-xs text-slate-500">
            Student identities, registered contact information, and prediction/download engagement
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search students..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-700">
          <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
            <tr>
              <th className="px-5 py-3">Student</th>
              <th className="px-5 py-3">Contact</th>
              <th className="px-5 py-3">Target Exam</th>
              <th className="px-5 py-3 text-center">Predictions Made</th>
              <th className="px-5 py-3 text-center">Docs Downloaded</th>
              <th className="px-5 py-3">Registered At</th>
              <th className="px-5 py-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map(std => (
              <tr key={std.id} className="hover:bg-slate-50/70 transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">
                      {std.fullName.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{std.fullName}</p>
                      <p className="text-[11px] text-slate-400 font-mono">ID: {std.id}</p>
                    </div>
                  </div>
                </td>

                <td className="px-5 py-3.5">
                  <div className="space-y-0.5">
                    <p className="flex items-center gap-1.5 text-slate-800">
                      <Mail className="w-3 h-3 text-slate-400" />
                      {std.email}
                    </p>
                    <p className="flex items-center gap-1.5 text-slate-500 text-[11px]">
                      <Phone className="w-3 h-3 text-slate-400" />
                      {std.mobileNumber}
                    </p>
                  </div>
                </td>

                <td className="px-5 py-3.5">
                  <span className="font-semibold text-indigo-600 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded">
                    {std.targetExam || 'General'}
                  </span>
                </td>

                <td className="px-5 py-3.5 text-center font-mono font-semibold text-slate-800">
                  {std.savedPredictionsCount || 0}
                </td>

                <td className="px-5 py-3.5 text-center font-mono font-semibold text-slate-800">
                  {std.totalDownloads || 0}
                </td>

                <td className="px-5 py-3.5 text-slate-500 text-[11px]">
                  {std.registeredAt}
                </td>

                <td className="px-5 py-3.5 text-center">
                  <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {std.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
