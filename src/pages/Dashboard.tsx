import { useAuth } from "../context/AuthContext";
import { Navbar } from "../components/Navbar";
import { Sidebar } from "../components/Sidebar";
import { useState } from "react";

export default function Dashboard() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-16">
        <div className="flex justify-end p-4">
          <button 
            onClick={() => setSidebarOpen(true)}
            className="relative w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold"
          >
            {user?.name?.[0]?.toUpperCase()}
            <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs rounded-full px-1">
              {user?.team?.members?.length ?? 0}
            </span>
          </button>
        </div>
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold mb-4">Welcome, {user?.name}</h1>
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Team: {user?.team?.name ?? "No team"}</h2>
            <p>Team members: {user?.team?.members?.length ?? 0}</p>
          </div>
        </div>
      </div>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </div>
  );
}