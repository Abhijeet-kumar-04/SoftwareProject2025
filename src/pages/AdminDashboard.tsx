import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Users, Users2, Mail, Trash2, BarChart3, ChevronRight, AlertCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import * as adminClient from "../services/admin.client";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [teams, setTeams] = useState<any[]>([]);
  const [invites, setInvites] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [userPage, setUserPage] = useState(1);
  const [teamPage, setTeamPage] = useState(1);

  useEffect(() => {
    // Require login as admin; redirect to admin login page if not present
    if (!user) {
      navigate("/admin");
      return;
    }
    loadData();
  }, [activeTab, userPage, teamPage]);

  const loadData = async () => {
    setLoading(true);
    setError("");
    try {
      if (activeTab === "overview") {
        const resp = await adminClient.getStats();
        setStats(resp.stats);
      } else if (activeTab === "users") {
        const resp = await adminClient.getAllUsers(userPage);
        setUsers(resp.users || []);
      } else if (activeTab === "teams") {
        const resp = await adminClient.getAllTeams(teamPage);
        setTeams(resp.teams || []);
      } else if (activeTab === "invites") {
        const resp = await adminClient.getPendingInvites();
        setInvites(resp.invites || []);
      }
    } catch (err: any) {
      console.error("Load data error:", err);
      setError(err.error || "Failed to load data. Make sure you are logged in as admin.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId: string, userName: string) => {
    if (!confirm(`Delete user "${userName}"? This cannot be undone.`)) return;
    try {
      await adminClient.deleteUser(userId);
      setUsers(users.filter(u => u._id !== userId));
      alert("User deleted successfully");
    } catch (err: any) {
      console.error(err);
      alert(err.error || "Failed to delete user");
    }
  };

  const handleDeleteTeam = async (teamId: string, teamName: string) => {
    if (!confirm(`Delete team "${teamName}"? This cannot be undone.`)) return;
    try {
      await adminClient.deleteTeam(teamId);
      setTeams(teams.filter(t => t._id !== teamId));
      alert("Team deleted successfully");
    } catch (err: any) {
      console.error(err);
      alert(err.error || "Failed to delete team");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Navbar />
      <div className="pt-20 px-4 md:px-8 py-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-slate-400">Welcome, {user?.name}!</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-8 p-4 bg-red-900/20 border border-red-500 rounded-xl flex items-start gap-3">
            <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
            <div>
              <p className="text-red-200 font-semibold">Error</p>
              <p className="text-red-300 text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
          {[
            { id: "overview", label: "Overview", icon: BarChart3 },
            { id: "users", label: "Users", icon: Users },
            { id: "teams", label: "Teams", icon: Users2 },
            { id: "invites", label: "Invitations", icon: Mail },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => { 
                  setActiveTab(tab.id); 
                  setUserPage(1); 
                  setTeamPage(1);
                  setError("");
                }}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                }`}
              >
                <Icon size={20} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
            <p className="text-slate-400 mt-4">Loading...</p>
          </div>
        ) : (
          <>
            {/* Overview Tab */}
            {activeTab === "overview" && stats && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 rounded-xl shadow-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100 text-sm font-semibold">Total Users</p>
                      <p className="text-4xl font-bold text-white mt-2">{stats.totalUsers || 0}</p>
                    </div>
                    <Users size={40} className="text-blue-300 opacity-20" />
                  </div>
                </div>
                <div className="bg-gradient-to-br from-green-600 to-green-700 p-6 rounded-xl shadow-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-100 text-sm font-semibold">Total Teams</p>
                      <p className="text-4xl font-bold text-white mt-2">{stats.totalTeams || 0}</p>
                    </div>
                    <Users2 size={40} className="text-green-300 opacity-20" />
                  </div>
                </div>
                <div className="bg-gradient-to-br from-yellow-600 to-yellow-700 p-6 rounded-xl shadow-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-yellow-100 text-sm font-semibold">Pending Invites</p>
                      <p className="text-4xl font-bold text-white mt-2">{stats.totalInvites || 0}</p>
                    </div>
                    <Mail size={40} className="text-yellow-300 opacity-20" />
                  </div>
                </div>
                <div className="bg-gradient-to-br from-purple-600 to-purple-700 p-6 rounded-xl shadow-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-100 text-sm font-semibold">Accepted</p>
                      <p className="text-4xl font-bold text-white mt-2">{stats.acceptedInvites || 0}</p>
                    </div>
                    <ChevronRight size={40} className="text-purple-300 opacity-20" />
                  </div>
                </div>
              </div>
            )}

            {/* Users Tab */}
            {activeTab === "users" && (
              <div className="bg-slate-800 rounded-xl shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-700">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Name</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Email</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Team</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Joined</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                      {users.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="px-6 py-8 text-center text-slate-400">
                            No users found
                          </td>
                        </tr>
                      ) : (
                        users.map((u) => (
                          <tr key={u._id} className="hover:bg-slate-700 transition">
                            <td className="px-6 py-4 text-sm text-white font-medium">{u.name}</td>
                            <td className="px-6 py-4 text-sm text-slate-400">{u.email}</td>
                            <td className="px-6 py-4 text-sm text-slate-400">{u.team?.name || "—"}</td>
                            <td className="px-6 py-4 text-sm text-slate-400">
                              {new Date(u.createdAt).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4 text-sm">
                              <button
                                onClick={() => handleDeleteUser(u._id, u.name)}
                                className="text-red-500 hover:text-red-400 transition flex items-center gap-1"
                              >
                                <Trash2 size={16} />
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Teams Tab */}
            {activeTab === "teams" && (
              <div className="grid gap-6">
                {teams.length === 0 ? (
                  <div className="bg-slate-800 p-12 rounded-xl text-center">
                    <p className="text-slate-400 text-lg">No teams found</p>
                  </div>
                ) : (
                  teams.map((team) => (
                    <div key={team._id} className="bg-slate-800 p-6 rounded-xl shadow-xl hover:shadow-2xl transition">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-white">{team.name}</h3>
                          <p className="text-sm text-slate-400 mt-1">
                            Leader: <span className="text-slate-300">{team.leader?.name}</span>
                          </p>
                        </div>
                        <button
                          onClick={() => handleDeleteTeam(team._id, team.name)}
                          className="text-red-500 hover:text-red-400 transition"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-slate-700 p-3 rounded-lg">
                          <p className="text-slate-400 text-sm">Members</p>
                          <p className="text-2xl font-bold text-white mt-1">{team.members?.length || 0}/5</p>
                        </div>
                        <div className="bg-slate-700 p-3 rounded-lg">
                          <p className="text-slate-400 text-sm">Created</p>
                          <p className="text-sm text-white mt-1">{new Date(team.createdAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                      {team.members && team.members.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-slate-700">
                          <p className="text-sm text-slate-400 mb-3">Members:</p>
                          <div className="space-y-2">
                            {team.members.map((m: any, idx: number) => (
                              <div key={idx} className="flex items-center gap-2 text-sm text-slate-300">
                                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                {m.user?.name || m.name} ({m.email})
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Invitations Tab */}
            {activeTab === "invites" && (
              <div className="grid gap-4">
                {invites.length === 0 ? (
                  <div className="bg-slate-800 p-12 rounded-xl text-center">
                    <p className="text-slate-400 text-lg">No pending invitations</p>
                  </div>
                ) : (
                  invites.map((invite) => (
                    <div key={invite._id} className="bg-slate-800 p-6 rounded-xl shadow-xl hover:shadow-2xl transition border-l-4 border-yellow-500">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-slate-400 text-sm">From</p>
                          <p className="text-white font-semibold mt-1">{invite.from?.name}</p>
                          <p className="text-slate-400 text-xs">{invite.from?.email}</p>
                        </div>
                        <div>
                          <p className="text-slate-400 text-sm">To</p>
                          <p className="text-white font-semibold mt-1">{invite.to?.name}</p>
                          <p className="text-slate-400 text-xs">{invite.to?.email}</p>
                        </div>
                        <div>
                          <p className="text-slate-400 text-sm">Team</p>
                          <p className="text-white font-semibold mt-1">{invite.team?.name}</p>
                          <p className="text-slate-400 text-xs">{new Date(invite.createdAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}