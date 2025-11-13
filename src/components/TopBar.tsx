import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Sidebar } from "./Sidebar";

export function TopBar() {
  const { user } = useAuth();
  console.log("TopBar user:", user);
  const [open, setOpen] = useState(false);

  const teamSize = user?.team?.members?.length ?? 0;
  return (
    <>
      <div className="w-full flex items-center justify-end gap-4 p-4">
        {user && (
          <div className="flex items-center gap-3">
            <div className="text-sm text-gray-600">Team: <span className="font-semibold">{teamSize}</span></div>
            <button
              aria-label="open profile"
              onClick={() => setOpen(true)}
              className="relative w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center"
            >
              <span className="sr-only">Open sidebar</span>
              {user.name?.[0]?.toUpperCase() ?? "U"}
              {/* visible small badge for team size */}
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full px-1">
                {teamSize}
              </span>
            </button>
          </div>
        )}
      </div>
      <Sidebar open={open} onClose={() => setOpen(false)} />
    </>
  );
}