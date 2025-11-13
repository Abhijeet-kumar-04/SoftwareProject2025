import React, { useEffect, useState } from "react";
import { Bell, X, Check, XCircle } from "lucide-react";
import { getMyInvites, acceptInvite, declineInvite } from "../services/invite.client";

export function NotificationPanel() {
  const [open, setOpen] = useState(false);
  const [invites, setInvites] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      fetchInvites();
    }
  }, [open]);

  const fetchInvites = async () => {
    setLoading(true);
    try {
      const resp = await getMyInvites();
      setInvites(resp.invites || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (inviteId: string) => {
    try {
      await acceptInvite(inviteId);
      setInvites(invites.filter(i => i._id !== inviteId));
      // Refresh user data
      window.location.reload();
    } catch (err) {
      console.error(err);
      alert("Failed to accept invite");
    }
  };

  const handleDecline = async (inviteId: string) => {
    try {
      await declineInvite(inviteId);
      setInvites(invites.filter(i => i._id !== inviteId));
    } catch (err) {
      console.error(err);
      alert("Failed to decline invite");
    }
  };

  return (
    <>
      {/* Notification Bell Icon */}
      <button
        onClick={() => setOpen(true)}
        className="relative p-2 text-gray-700 hover:text-blue-600 transition"
        aria-label="Notifications"
      >
        <Bell size={24} />
        {invites.length > 0 && (
          <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
            {invites.length}
          </span>
        )}
      </button>

      {/* Notification Panel */}
      <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}>
        <div
          className={`absolute inset-0 bg-black/30 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <div
          className={`fixed right-0 top-16 h-[calc(100vh-64px)] w-96 bg-white shadow-2xl transform transition-transform duration-300 ${
            open ? "translate-x-0" : "translate-x-full"
          } overflow-auto`}
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Notifications</h2>
              <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>

            {loading ? (
              <div className="text-center py-8 text-gray-500">Loading...</div>
            ) : invites.length === 0 ? (
              <div className="text-center py-8 text-gray-500">No pending invites</div>
            ) : (
              <div className="space-y-4">
                {invites.map((invite: any) => (
                  <div key={invite._id} className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="mb-3">
                      <p className="font-semibold text-gray-900">
                        {invite.from?.name} invited you to join
                      </p>
                      <p className="text-lg font-bold text-blue-600 mt-1">{invite.team?.name}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(invite.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleAccept(invite._id)}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg flex items-center justify-center gap-2 transition font-medium"
                      >
                        <Check size={18} />
                        Accept
                      </button>
                      <button
                        onClick={() => handleDecline(invite._id)}
                        className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg flex items-center justify-center gap-2 transition font-medium"
                      >
                        <XCircle size={18} />
                        Decline
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}