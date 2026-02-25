import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, Loader2 } from 'lucide-react';
import { NewCandidate } from '../types';

export default function CandidateForm() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<NewCandidate>({
    name: '',
    email: '',
    phone: '',
    position: '',
    experience: 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/candidates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to register candidate');
      }

      navigate('/candidates');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-black/5">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight">Register Candidate</h1>
          <p className="text-muted mt-2">Add a new talent to your candidate pool.</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl text-sm border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted px-1">Full Name</label>
              <input
                required
                type="text"
                className="w-full px-4 py-3 rounded-2xl bg-[#f9f9f9] border border-black/5 focus:outline-none focus:ring-2 focus:ring-black/5 transition-all"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted px-1">Email Address</label>
              <input
                required
                type="email"
                className="w-full px-4 py-3 rounded-2xl bg-[#f9f9f9] border border-black/5 focus:outline-none focus:ring-2 focus:ring-black/5 transition-all"
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted px-1">Phone Number</label>
              <input
                type="tel"
                className="w-full px-4 py-3 rounded-2xl bg-[#f9f9f9] border border-black/5 focus:outline-none focus:ring-2 focus:ring-black/5 transition-all"
                placeholder="+244 (923) 000-0000"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted px-1">Position</label>
              <input
                required
                type="text"
                className="w-full px-4 py-3 rounded-2xl bg-[#f9f9f9] border border-black/5 focus:outline-none focus:ring-2 focus:ring-black/5 transition-all"
                placeholder="Senior Frontend Engineer"
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted px-1">Years of Experience</label>
              <input
                type="number"
                min="0"
                className="w-full px-4 py-3 rounded-2xl bg-[#f9f9f9] border border-black/5 focus:outline-none focus:ring-2 focus:ring-black/5 transition-all"
                placeholder="5"
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: parseInt(e.target.value) || 0 })}
              />
            </div>
          </div>

          <button
            disabled={loading}
            type="submit"
            className="w-full bg-black text-white py-4 rounded-2xl font-medium flex items-center justify-center gap-2 hover:bg-black/90 transition-all disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <UserPlus className="w-5 h-5" />
                Register Candidate
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
