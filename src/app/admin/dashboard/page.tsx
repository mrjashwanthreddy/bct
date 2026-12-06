"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, Users, AlertCircle, CheckCircle, Clock, BarChart3 } from "lucide-react";

type Team = {
  id: string;
  team_name: string;
  captain_name: string;
  captain_phone: string;
  city: string;
  utr_id: string;
  payment_screenshot_url: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  group: string | null;
  players: {
    full_name: string;
    phone_number: string;
    player_role: string;
  }[];
  rejected_reason: string | null;
  created_at: string;
};

export default function AdminDashboard() {
  const router = useRouter();
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    const adminSession = localStorage.getItem('adminSession');
    if (!adminSession) {
      router.push('/admin/login');
      return;
    }

    setSession(JSON.parse(adminSession));
    fetchTeams();
  }, [router]);

  const fetchTeams = async () => {
    const response = await fetch('/api/admin/teams');
    const data = await response.json();
    setTeams(data.teams || []);
    setLoading(false);
  };

  const handleApprove = async (teamId: string) => {
    await fetch(`/api/admin/teams/${teamId}/approve`, { method: 'POST' });
    fetchTeams();
  };

  const handleReject = async (teamId: string, reason: string) => {
    if (confirm('Are you sure you want to reject this team?')) {
      await fetch(`/api/admin/teams/${teamId}/reject`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason }),
      });
      fetchTeams();
    }
  };

  const stats = {
    total: teams.length,
    pending: teams.filter(t => t.status === 'PENDING').length,
    approved: teams.filter(t => t.status === 'APPROVED').length,
    rejected: teams.filter(t => t.status === 'REJECTED').length,
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-cyan-400 border-t-transparent"></div>
      </div>
    );
  }

  const pendingTeams = teams.filter(t => t.status === 'PENDING');
  const approvedTeams = teams.filter(t => t.status === 'APPROVED');

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-slate-400">Manage tournament registrations and teams</p>
          </div>
          <button
            onClick={() => {
              localStorage.removeItem('adminSession');
              router.push('/admin/login');
            }}
            className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white bg-slate-800 rounded-full hover:bg-slate-700 transition-colors"
          >
            Logout
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-800/50 rounded-xl p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-full flex items-center justify-center mr-4">
                <Users className="h-6 w-6 text-cyan-400" />
              </div>
              <div>
                <p className="text-slate-400 text-sm">Total Teams</p>
                <p className="text-2xl font-bold text-white">{stats.total}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center mr-4">
                <Clock className="h-6 w-6 text-amber-400" />
              </div>
              <div>
                <p className="text-slate-400 text-sm">Pending</p>
                <p className="text-2xl font-bold text-white">{stats.pending}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center mr-4">
                <CheckCircle className="h-6 w-6 text-emerald-400" />
              </div>
              <div>
                <p className="text-slate-400 text-sm">Approved</p>
                <p className="text-2xl font-bold text-white">{stats.approved}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center mr-4">
                <AlertCircle className="h-6 w-6 text-red-400" />
              </div>
              <div>
                <p className="text-slate-400 text-sm">Rejected</p>
                <p className="text-2xl font-bold text-white">{stats.rejected}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pending Teams Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <Clock className="h-6 w-6 mr-3 text-amber-400" />
            Pending Applications ({pendingTeams.length})
          </h2>

          {pendingTeams.length === 0 ? (
            <div className="bg-slate-800/50 rounded-xl p-8 text-center">
              <Shield className="h-12 w-12 text-cyan-400/40 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No pending applications</h3>
              <p className="text-slate-400">All registrations have been processed</p>
            </div>
          ) : (
            <div className="space-y-6">
              {pendingTeams.map((team) => (
                <div key={team.id} className="bg-slate-800/50 rounded-xl p-6 border border-cyan-500/20">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white">{team.team_name}</h3>
                      <p className="text-slate-400">Captain: {team.captain_name} | Phone: {team.captain_phone}</p>
                      <p className="text-slate-500 text-sm">Submitted: {new Date(team.created_at).toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="bg-slate-900/50 rounded-lg p-4 mb-4">
                    <h4 className="text-sm font-semibold text-cyan-400 mb-2">Squad Members (6 players)</h4>
                    <div className="grid md:grid-cols-6 gap-2">
                      {team.players.map((player, idx) => (
                        <div key={idx} className="bg-slate-800/30 rounded p-2 text-center">
                          <p className="text-xs text-slate-400">{player.player_role}</p>
                          <p className="text-sm font-medium text-white truncate">{player.full_name.split(' ')[0]}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <h4 className="text-sm font-semibold text-cyan-400 mb-2">Payment Details</h4>
                      <p className="text-slate-300">UTR: {team.utr_id}</p>
                      <p className="text-slate-300">Amount: ₹500</p>
                    </div>

                    {team.payment_screenshot_url && (
                      <div>
                        <h4 className="text-sm font-semibold text-cyan-400 mb-2">Receipt</h4>
                        <img
                          src={team.payment_screenshot_url}
                          alt="Payment receipt"
                          className="max-h-32 rounded border border-slate-700 object-contain"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex gap-3 justify-end">
                    <button
                      onClick={() => handleReject(team.id, 'Payment verification failed')}
                      className="px-4 py-2 text-sm font-medium text-red-300 bg-red-500/10 rounded-full hover:bg-red-500/20 transition-colors"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => handleApprove(team.id)}
                      className="px-6 py-2 text-sm font-medium text-white bg-emerald-500 rounded-full hover:bg-emerald-600 transition-colors"
                    >
                      Approve
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Approved Teams Section */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <CheckCircle className="h-6 w-6 mr-3 text-emerald-400" />
            Approved Teams ({approvedTeams.length})
          </h2>

          {approvedTeams.length === 0 ? (
            <div className="bg-slate-800/50 rounded-xl p-8 text-center">
              <Shield className="h-12 w-12 text-cyan-400/40 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No teams approved yet</h3>
              <p className="text-slate-400">Pending team approvals will appear here</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {approvedTeams.map((team) => (
                <div key={team.id} className="bg-slate-800/50 rounded-xl p-5 border border-cyan-500/20">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-bold text-white">{team.team_name}</h3>
                    <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-full">
                      {team.group || 'Ungrouped'}
                    </span>
                  </div>

                  <div className="space-y-2 text-slate-300 text-sm">
                    <p>Captain: {team.captain_name}</p>
                    <p>Players: {team.players.length}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}