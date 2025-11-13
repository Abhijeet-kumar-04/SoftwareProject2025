import { CreditCard, Users, FileText, Mail } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Alert, AlertDescription } from './ui/alert';

export function RegistrationSection() {
  return (
    <section id="register" className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl mb-4">Register Your Team</h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Secure your spot in India's premier national-level coding competition
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Registration Details */}
          <Card className="p-8 bg-white/10 backdrop-blur-sm border-white/20 text-white">
            <h3 className="text-2xl mb-6">Registration Details</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg mb-2">Team Composition</h4>
                  <p className="text-blue-100">Teams of up to 3 members (UG/PG/PhD students)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CreditCard className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg mb-2">Registration Fee</h4>
                  <p className="text-blue-100">₹2,000 per team (one-time payment)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-indigo-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg mb-2">Deadline</h4>
                  <p className="text-blue-100">December 30, 2025</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-pink-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg mb-2">Confirmation</h4>
                  <p className="text-blue-100">Email confirmation with team credentials</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Payment Details */}
          <Card className="p-8 bg-white/10 backdrop-blur-sm border-white/20 text-white">
            <h3 className="text-2xl mb-6">Payment Information</h3>
            
            <div className="space-y-4 mb-6">
              <div className="bg-white/5 rounded-lg p-4">
                <p className="text-sm text-blue-200 mb-1">Account Number</p>
                <p className="text-lg">XXX</p>
              </div>

              <div className="bg-white/5 rounded-lg p-4">
                <p className="text-sm text-blue-200 mb-1">Account Holder Name</p>
                <p className="text-lg">YYYY</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-lg p-4">
                  <p className="text-sm text-blue-200 mb-1">Bank</p>
                  <p className="text-lg">SBI</p>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <p className="text-sm text-blue-200 mb-1">Branch</p>
                  <p className="text-lg">NIT Silchar</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-lg p-4">
                  <p className="text-sm text-blue-200 mb-1">IFSC Code</p>
                  <p className="text-lg">SBIN0007061</p>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <p className="text-sm text-blue-200 mb-1">MICR Code</p>
                  <p className="text-lg">788002004</p>
                </div>
              </div>
            </div>

            <Alert className="bg-amber-500/20 border-amber-400/50">
              <AlertDescription className="text-white">
                Please keep your payment receipt/transaction ID handy. You'll need to upload it during registration.
              </AlertDescription>
            </Alert>
          </Card>
        </div>

        {/* Registration Button */}
        <div className="text-center">
          <Card className="inline-block p-8 bg-white/10 backdrop-blur-sm border-white/20">
            <h3 className="text-2xl mb-4">Ready to Compete?</h3>
            <p className="text-blue-100 mb-6 max-w-md">
              Click below to fill out the registration form. Make sure all team members' details are accurate.
            </p>
            <Button 
              size="lg"
              className="bg-white text-blue-900 hover:bg-blue-50 px-12 py-6 text-lg"
              onClick={() => window.open('https://forms.gle/U8QgWKioaw4MnAbX8', '_blank')}
            >
              Complete Registration Form
            </Button>
            <p className="text-sm text-blue-200 mt-4">
              Registration closes on December 30, 2025
            </p>
          </Card>
        </div>

        {/* What's Included */}
        <div className="mt-16 bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
          <h3 className="text-2xl mb-6 text-center">What's Included in Registration</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-3">🏆</div>
              <h4 className="text-lg mb-2">Competition Access</h4>
              <p className="text-blue-100">Access to all three rounds of the competition</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🏨</div>
              <h4 className="text-lg mb-2">Free Accommodation</h4>
              <p className="text-blue-100">Complimentary stay during the final round at NIT Silchar</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🎓</div>
              <h4 className="text-lg mb-2">Certificates</h4>
              <p className="text-blue-100">Participation and performance-based certificates</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🍽️</div>
              <h4 className="text-lg mb-2">Gala Dinner</h4>
              <p className="text-blue-100">Conference dinner with academicians and peers</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🎯</div>
              <h4 className="text-lg mb-2">Mentorship</h4>
              <p className="text-blue-100">Guidance from industry experts and faculty</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🗺️</div>
              <h4 className="text-lg mb-2">Local Tours</h4>
              <p className="text-blue-100">Opportunity to explore local attractions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
