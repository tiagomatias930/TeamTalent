import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, UserPlus, TrendingUp, Clock, CheckCircle2 } from 'lucide-react';
import { Candidate } from '../types';

export default function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    recent: 0,
    senior: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/candidates');
        const data: Candidate[] = await response.json();
        
        const now = new Date();
        const last24h = new Date(now.getTime() - 24 * 60 * 60 * 1000);
        
        setStats({
          total: data.length,
          recent: data.filter(c => new Date(c.created_at) > last24h).length,
          senior: data.filter(c => c.experience >= 5).length,
        });
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      }
    };
    fetchStats();
  }, []);

  const statCards = [
    { label: 'Total Candidates', value: stats.total, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'New Today', value: stats.recent, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Senior Talent', value: stats.senior, icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Welcome back</h1>
        <p className="text-muted mt-1">Here's what's happening with your recruitment pipeline.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-3xl shadow-sm border border-black/5">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-2xl ${stat.bg}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">Real-time</span>
            </div>
            <div className="space-y-1">
              <h3 className="text-4xl font-light tracking-tight">{stat.value}</h3>
              <p className="text-sm text-muted">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-black/5">
          <h2 className="text-xl font-semibold mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              to="/register"
              className="flex flex-col items-center justify-center p-6 rounded-2xl border border-dashed border-black/10 hover:border-black/30 hover:bg-[#f9f9f9] transition-all group"
            >
              <UserPlus className="w-8 h-8 mb-3 text-muted group-hover:text-black transition-colors" />
              <span className="font-medium">Add Candidate</span>
            </Link>
            <Link
              to="/candidates"
              className="flex flex-col items-center justify-center p-6 rounded-2xl border border-dashed border-black/10 hover:border-black/30 hover:bg-[#f9f9f9] transition-all group"
            >
              <Users className="w-8 h-8 mb-3 text-muted group-hover:text-black transition-colors" />
              <span className="font-medium">View All</span>
            </Link>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-black/5">
          <h2 className="text-xl font-semibold mb-6">System Status</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-[#f9f9f9]">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <span className="text-sm font-medium">Database Connection</span>
              </div>
              <span className="text-xs font-mono text-muted uppercase">Active</span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-[#f9f9f9]">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <span className="text-sm font-medium">API Endpoints</span>
              </div>
              <span className="text-xs font-mono text-muted uppercase">Healthy</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
