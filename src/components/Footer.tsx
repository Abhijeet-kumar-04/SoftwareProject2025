import { Facebook, Twitter, Linkedin, Instagram, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white">H26</span>
              </div>
              <div>
                <h3 className="text-lg">Hackathon 2026</h3>
                <p className="text-xs text-gray-400">NIT Silchar</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              National-level coding competition fostering innovation in AI, ML, and emerging technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#home" className="hover:text-white transition">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition">About NIT Silchar</a>
              </li>
              <li>
                <a href="#rounds" className="hover:text-white transition">Competition Rounds</a>
              </li>
              <li>
                <a href="#prizes" className="hover:text-white transition">Prizes</a>
              </li>
              <li>
                <a href="#timeline" className="hover:text-white transition">Timeline</a>
              </li>
            </ul>
          </div>

          {/* Important Info */}
          <div>
            <h4 className="text-lg mb-4">Important</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Registration Deadline: Dec 30, 2025</li>
              <li>Registration Fee: ₹2,000/team</li>
              <li>Team Size: Up to 3 members</li>
              <li>Prize Pool: ₹1,20,000</li>
              <li>Venue: NIT Silchar, Assam</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>NIT Silchar, Assam - 788010</li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                hackathon2026@nits.ac.in
              </li>
              <li>Organized by: CSE Department</li>
            </ul>
            <div className="flex gap-3 mt-4">
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-400 transition">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>© 2025 Hackathon 2026 - National Institute of Technology, Silchar. All rights reserved.</p>
          <p className="mt-2">Organized by Faculty & Students of CSE Department, NIT Silchar</p>
        </div>
      </div>
    </footer>
  );
}
