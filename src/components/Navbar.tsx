import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { NotificationPanel } from "./NotificationPanel";

interface NavbarProps {
  onAssessmentClick?: () => void;
}

export function Navbar({ onAssessmentClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);
  const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    let mounted = true;
    async function checkAdmin() {
      if (!user) { if (mounted) setIsAdmin(false); return; }
      try {
        const res = await fetch(`${API_BASE}/api/admin/is-admin`, { credentials: "include" });
        if (!res.ok) { if (mounted) setIsAdmin(false); return; }
        // only parse JSON when server sent JSON
        const contentType = res.headers.get("content-type") || "";
        if (!contentType.includes("application/json")) {
          console.error("Expected JSON but got:", await res.text().catch(() => "<no body>"));
          if (mounted) setIsAdmin(false);
          return;
        }
        const json = await res.json();
        if (mounted) setIsAdmin(!!json.isAdmin);
      } catch (e) {
        console.error("admin check error:", e);
        if (mounted) setIsAdmin(false);
      }
    }
    checkAdmin();
    return () => { mounted = false; };
  }, [user]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  const handleAssessmentClick = () => {
    setIsOpen(false);
    onAssessmentClick?.();
  };

  return (
    <>
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white">H26</span>
              </div>
              <div>
                <h1 className="text-blue-900">Hackathon 2026</h1>
                <p className="text-xs text-gray-600">NIT Silchar</p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-blue-600 transition">
                Home
              </button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-600 transition">
                About
              </button>
              <button onClick={() => scrollToSection('rounds')} className="text-gray-700 hover:text-blue-600 transition">
                Rounds
              </button>
              <button onClick={() => scrollToSection('prizes')} className="text-gray-700 hover:text-blue-600 transition">
                Prizes
              </button>
              <button onClick={() => scrollToSection('timeline')} className="text-gray-700 hover:text-blue-600 transition">
                Timeline
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-600 transition">
                Contact
              </button>
              <Button onClick={handleAssessmentClick} variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                Practice Arena
              </Button>
              {isAdmin && (
                <button
                  onClick={() => navigate('/admin')}
                  className="text-gray-700 hover:text-blue-600 transition"
                >
                  Admin
                </button>
              )}

              {/* Notifications + Auth */}
              {user && <NotificationPanel />}

              {/* Auth Buttons / Profile */}
              {!user ? (
                <>
                  <Button 
                    onClick={() => navigate('/login')}
                    className="bg-blue-500 hover:bg-blue-600 text-white"
                  >
                    Login
                  </Button>
                  <Button 
                    onClick={() => navigate('/signup')}
                    className="bg-green-500 hover:bg-green-600 text-white"
                  >
                    Signup
                  </Button>
                </>
              ) : (
                <button 
                  onClick={() => setSidebarOpen(true)}
                  className="relative w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold hover:bg-blue-700 transition"
                >
                  {user.name?.[0]?.toUpperCase()}
                  <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs rounded-full px-1">
                    {user.team?.members?.length ?? 0}
                  </span>
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="md:hidden pb-4 space-y-3">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left py-2 text-gray-700 hover:text-blue-600">
                Home
              </button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left py-2 text-gray-700 hover:text-blue-600">
                About
              </button>
              <button onClick={() => scrollToSection('rounds')} className="block w-full text-left py-2 text-gray-700 hover:text-blue-600">
                Rounds
              </button>
              <button onClick={() => scrollToSection('prizes')} className="block w-full text-left py-2 text-gray-700 hover:text-blue-600">
                Prizes
              </button>
              <button onClick={() => scrollToSection('timeline')} className="block w-full text-left py-2 text-gray-700 hover:text-blue-600">
                Timeline
              </button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left py-2 text-gray-700 hover:text-blue-600">
                Contact
              </button>
              <Button onClick={handleAssessmentClick} variant="outline" className="w-full border-blue-600 text-blue-600">
                Practice Arena
              </Button>
              {isAdmin && (
                <button
                  onClick={() => { navigate('/admin'); setIsOpen(false); }}
                  className="block w-full text-left py-2 text-gray-700 hover:text-blue-600"
                >
                  Admin
                </button>
              )}

              {/* Auth Buttons / Profile Mobile */}
              {!user ? (
                <>
                  <Button 
                    onClick={() => { navigate('/login'); setIsOpen(false); }}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white"
                  >
                    Login
                  </Button>
                  <Button 
                    onClick={() => { navigate('/signup'); setIsOpen(false); }}
                    className="w-full bg-green-500 hover:bg-green-600 text-white"
                  >
                    Signup
                  </Button>
                </>
              ) : (
                <button 
                  onClick={() => { setSidebarOpen(true); setIsOpen(false); }}
                  className="w-full relative py-2 rounded bg-blue-600 text-white font-bold hover:bg-blue-700 transition"
                >
                  {user.name?.[0]?.toUpperCase()} - {user.name}
                </button>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Sidebar - only render when user is logged in */}
      {user && <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />}
    </>
  );
}
