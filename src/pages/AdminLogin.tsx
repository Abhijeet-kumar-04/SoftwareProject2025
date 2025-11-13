import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login as authLogin, logout as authLogout } from "../services/auth.client";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      // 1) perform login (backend should set cookie)
      await authLogin({ email, password });

      // 2) immediately fetch /me to confirm backend set cookie and return user
      const meRes = await fetch(`${API_BASE}/api/me`, { credentials: "include" });
      const meCt = meRes.headers.get("content-type") || "";
      if (!meRes.ok || !meCt.includes("application/json")) {
        // show diagnostic instead of auto-logout
        const preview = await meRes.text().catch(() => "<no body>");
        throw new Error(`/api/me failed (status ${meRes.status}). Preview: ${preview.slice(0,200)}`);
      }
      const meJson = await meRes.json();
      if (!meJson.user) {
        throw new Error("Not authenticated after login (no user returned). Check cookies/CORS.");
      }

      // 3) check admin status
      const adminRes = await fetch(`${API_BASE}/api/admin/is-admin`, { credentials: "include" });
      const adminCt = adminRes.headers.get("content-type") || "";
      if (!adminRes.ok || !adminCt.includes("application/json")) {
        const preview = await adminRes.text().catch(() => "<no body>");
        throw new Error(`Admin check failed (status ${adminRes.status}). Preview: ${preview.slice(0,200)}`);
      }
      const adminJson = await adminRes.json();
      if (!adminJson.isAdmin) {
        throw new Error("You are not an admin.");
      }

      // success — navigate to admin dashboard; avoid full reload unless necessary
      navigate("/admin/dashboard");
    } catch (err: any) {
      console.error("Admin login error:", err);
      setError(err?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Admin Login</h2>
        <p className="text-sm text-gray-600 mb-6">Sign in with your admin account</p>
        {error && <div className="mb-4 text-sm text-red-600">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}