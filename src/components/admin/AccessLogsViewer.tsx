import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Search, Download, Eye, Clock, Laptop } from 'lucide-react';

export const AccessLogsViewer: React.FC = () => {
  const { accessLogs } = useApp();
  const [search, setSearch] = useState('');
  const [filterAction, setFilterAction] = useState<'All' | 'VIEW' | 'DOWNLOAD'>('All');

  const filtered = accessLogs.filter(log => {
    const matchSearch =
      log.materialTitle.toLowerCase().includes(search.toLowerCase()) ||
      log.studentName.toLowerCase().includes(search.toLowerCase()) ||
      log.studentEmail.toLowerCase().includes(search.toLowerCase()) ||
      log.ipAddress.toLowerCase().includes(search.toLowerCase());

    const matchAction = filterAction === 'All' || log.action === filterAction;
    return matchSearch && matchAction;
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
      <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-base text-slate-900">
              Document Security & Access Audit Trail ({accessLogs.length})
            </h3>
            <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              DRM Active
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time tracking of student views and downloads to enforce SRS Section 6 document protection
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Action Filter */}
          <select
            value={filterAction}
            onChange={e => setFilterAction(e.target.value as any)}
            className="px-2.5 py-1.5 text-xs rounded-xl border border-slate-300 bg-white"
          >
            <option value="All">All Actions</option>
            <option value="VIEW">VIEW Events</option>
            <option value="DOWNLOAD">DOWNLOAD Events</option>
          </select>

          <div className="relative w-48 sm:w-60">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search audit trail..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-700">
          <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
            <tr>
              <th className="px-5 py-3">Timestamp</th>
              <th className="px-5 py-3">Action</th>
              <th className="px-5 py-3">Student Name & Email</th>
              <th className="px-5 py-3">Document Title</th>
              <th className="px-5 py-3">IP / Location</th>
              <th className="px-5 py-3">Client Agent</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map(log => (
              <tr key={log.id} className="hover:bg-slate-50/70 transition-colors">
                <td className="px-5 py-3.5 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                  {log.timestamp}
                </td>

                <td className="px-5 py-3.5">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      log.action === 'DOWNLOAD'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                    }`}
                  >
                    {log.action === 'DOWNLOAD' ? (
                      <Download className="w-3 h-3" />
                    ) : (
                      <Eye className="w-3 h-3" />
                    )}
                    {log.action}
                  </span>
                </td>

                <td className="px-5 py-3.5">
                  <div>
                    <p className="font-bold text-slate-900">{log.studentName}</p>
                    <p className="text-[11px] text-slate-500">{log.studentEmail}</p>
                  </div>
                </td>

                <td className="px-5 py-3.5">
                  <p className="font-semibold text-slate-800 line-clamp-1 max-w-xs">
                    {log.materialTitle}
                  </p>
                </td>

                <td className="px-5 py-3.5 font-mono text-[11px] text-slate-600">
                  {log.ipAddress}
                </td>

                <td className="px-5 py-3.5 text-[11px] text-slate-400 truncate max-w-[140px]">
                  {log.userAgent}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
