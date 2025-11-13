import { Mail, Phone, MapPin, Users } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl text-gray-900 mb-4">Contact Us</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Have questions? Our organizing team is here to help
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="p-6 hover:shadow-lg transition">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl text-gray-900 mb-2">Organizing Team</h3>
                  <p className="text-gray-600">
                    Faculty & 3rd year B.Tech Students<br />
                    Department of CSE, NIT Silchar
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-lg transition">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl text-gray-900 mb-2">Email Coordinators</h3>
                  <p className="text-gray-600">
                    CR, Section A & B<br />
                    B.Tech (CSE), 3rd year, NIT Silchar
                  </p>
                  <p className="text-blue-600 mt-2">hackathon2026@nits.ac.in</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-lg transition">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl text-gray-900 mb-2">Venue</h3>
                  <p className="text-gray-600">
                    National Institute of Technology Silchar<br />
                    Silchar, Assam - 788010<br />
                    India
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <h3 className="text-xl mb-3">Quick Response</h3>
              <p className="mb-4">
                For urgent queries, reach out to our coordinators. We typically respond within 24-48 hours.
              </p>
              <div className="flex flex-wrap gap-3">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <p className="text-sm">Response Time: 24-48 hrs</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <p className="text-sm">Available: Mon-Sat</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Visual & Additional Info */}
          <div className="space-y-6">
            <div className="rounded-lg overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1759884247144-53d52c31f859?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMGNvZGluZ3xlbnwxfHx8fDE3NjI3Mzg0MzV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Team Collaboration"
                className="w-full h-64 object-cover"
              />
            </div>

            <Card className="p-6">
              <h3 className="text-xl text-gray-900 mb-4">Frequently Asked Questions</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-gray-900 mb-2">Can I change team members after registration?</h4>
                  <p className="text-gray-600 text-sm">
                    Team changes are allowed until 7 days before Round 1. Contact coordinators for modification.
                  </p>
                </div>
                <div>
                  <h4 className="text-gray-900 mb-2">Is accommodation provided for all rounds?</h4>
                  <p className="text-gray-600 text-sm">
                    Free accommodation is provided only for the final offline round at NIT Silchar campus.
                  </p>
                </div>
                <div>
                  <h4 className="text-gray-900 mb-2">What if I don't receive confirmation email?</h4>
                  <p className="text-gray-600 text-sm">
                    Check spam folder first. If not found, contact coordinators with your registration details.
                  </p>
                </div>
                <div>
                  <h4 className="text-gray-900 mb-2">Are cross-institution teams allowed?</h4>
                  <p className="text-gray-600 text-sm">
                    Yes! Team members can be from different institutions across India.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-amber-50 border-amber-200">
              <h3 className="text-xl text-gray-900 mb-3">Need Help?</h3>
              <p className="text-gray-700 mb-4">
                Our support team is ready to assist you with registration, payment, or any competition-related queries.
              </p>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1">
                  Send Email
                </Button>
                <Button className="flex-1 bg-blue-600">
                  View FAQ
                </Button>
              </div>
            </Card>
          </div>
        </div>

        {/* Map or Additional Contact Info */}
        <div className="mt-16 bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl p-8">
          <div className="text-center mb-6">
            <h3 className="text-2xl text-gray-900 mb-2">Connect With Us</h3>
            <p className="text-gray-600">Follow us for updates, announcements, and competition highlights</p>
          </div>
          <div className="flex justify-center gap-6">
            <div className="bg-white rounded-lg px-6 py-3 shadow-sm">
              <p className="text-gray-600 text-sm">Official Website</p>
              <p className="text-blue-600">www.nits.ac.in</p>
            </div>
            <div className="bg-white rounded-lg px-6 py-3 shadow-sm">
              <p className="text-gray-600 text-sm">Department</p>
              <p className="text-blue-600">CSE, NIT Silchar</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
