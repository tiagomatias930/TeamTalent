import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { UserPlus, Search, Trash2, MoreHorizontal, Mail, Phone, Briefcase } from 'lucide-react';
import { Candidate } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function CandidateList() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchCandidates = async () => {
    try {
      const response = await fetch('/api/candidates');
      const data = await response.json();
      setCandidates(data);
    } catch (error) {
      console.error('Failed to fetch candidates:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to remove this candidate?')) return;
    
    try {
      await fetch(`/api/candidates/${id}`, { method: 'DELETE' });
      setCandidates(candidates.filter(c => c.id !== id));
    } catch (error) {
      console.error('Failed to delete candidate:', error);
    }
  };

  const filteredCandidates = candidates.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Candidates</h1>
          <p className="text-muted mt-1">Manage and track your recruitment pipeline.</p>
        </div>
        <Link
          to="/register"
          className="bg-black text-white px-6 py-3 rounded-2xl font-medium flex items-center justify-center gap-2 hover:bg-black/90 transition-all"
        >
          <UserPlus className="w-5 h-5" />
          Add Candidate
        </Link>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted w-5 h-5" />
        <input
          type="text"
          placeholder="Search by name, position or email..."
          className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-black/5 shadow-sm focus:outline-none focus:ring-2 focus:ring-black/5 transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-black/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-bottom border-black/5">
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-muted">Candidate</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-muted">Position</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-muted text-center">Experience</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-muted">Status</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-muted text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              <AnimatePresence mode="popLayout">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-muted">
                      <div className="flex flex-col items-center gap-2">
                        <div className="w-8 h-8 border-2 border-black/10 border-t-black rounded-full animate-spin" />
                        Loading candidates...
                      </div>
                    </td>
                  </tr>
                ) : filteredCandidates.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-muted">
                      No candidates found.
                    </td>
                  </tr>
                ) : (
                  filteredCandidates.map((candidate) => (
                    <motion.tr
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      key={candidate.id}
                      className="hover:bg-[#f9f9f9] transition-colors group"
                    >
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-medium">{candidate.name}</span>
                          <span className="text-xs text-muted flex items-center gap-1">
                            <Mail className="w-3 h-3" /> {candidate.email}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm">
                          <Briefcase className="w-4 h-4 text-muted" />
                          {candidate.position}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="text-sm font-mono">{candidate.experience}y</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100">
                          {candidate.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => handleDelete(candidate.id)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-muted hover:bg-black/5 rounded-lg transition-colors">
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
