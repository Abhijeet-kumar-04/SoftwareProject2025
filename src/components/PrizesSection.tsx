import { Trophy, Award, Medal, Star } from 'lucide-react';
import { Card } from './ui/card';

export function PrizesSection() {
  return (
    <section id="prizes" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl text-gray-900 mb-4">Prizes & Recognition</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Celebrating excellence with attractive prizes and certificates
          </p>
        </div>

        {/* Top 3 Prizes */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* 1st Prize */}
          <Card className="relative overflow-hidden p-8 text-center border-2 border-amber-400 hover:shadow-2xl transition transform hover:-translate-y-2">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-400 to-amber-600"></div>
            <div className="w-20 h-20 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Trophy className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl text-gray-900 mb-2">1st Prize</h3>
            <div className="text-4xl text-amber-600 mb-4">₹50,000</div>
            <p className="text-gray-600 mb-4">+ Certificate of Achievement</p>
            <div className="bg-amber-50 rounded-lg p-4">
              <p className="text-sm text-gray-700">Winners will be recognized as national champions in AI/ML innovation</p>
            </div>
          </Card>

          {/* 2nd Prize */}
          <Card className="relative overflow-hidden p-8 text-center border-2 border-gray-400 hover:shadow-2xl transition transform hover:-translate-y-2">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-gray-400 to-gray-600"></div>
            <div className="w-20 h-20 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Medal className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl text-gray-900 mb-2">2nd Prize</h3>
            <div className="text-4xl text-gray-600 mb-4">₹40,000</div>
            <p className="text-gray-600 mb-4">+ Certificate of Achievement</p>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-700">Outstanding performance in competitive coding and innovation</p>
            </div>
          </Card>

          {/* 3rd Prize */}
          <Card className="relative overflow-hidden p-8 text-center border-2 border-orange-400 hover:shadow-2xl transition transform hover:-translate-y-2">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-400 to-orange-600"></div>
            <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Award className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl text-gray-900 mb-2">3rd Prize</h3>
            <div className="text-4xl text-orange-600 mb-4">₹30,000</div>
            <p className="text-gray-600 mb-4">+ Certificate of Achievement</p>
            <div className="bg-orange-50 rounded-lg p-4">
              <p className="text-sm text-gray-700">Excellence in problem-solving and technical implementation</p>
            </div>
          </Card>
        </div>

        {/* Total Prize Pool */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 text-center text-white mb-16">
          <h3 className="text-3xl mb-4">Total Prize Pool</h3>
          <div className="text-6xl mb-4">₹1,20,000</div>
          <p className="text-xl text-blue-100">Rewarding innovation and excellence</p>
        </div>

        {/* Certificates Section */}
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg">
          <h3 className="text-3xl text-gray-900 mb-8 text-center">Certificates & Recognition</h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl text-gray-900 mb-3">Participation Certificate</h4>
              <p className="text-gray-600">Awarded to all registered participants who complete Round 1</p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl text-gray-900 mb-3">Appreciation Certificate</h4>
              <p className="text-gray-600">For participants securing at least 50% marks or ranking in top 75%</p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg">
              <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl text-gray-900 mb-3">Outstanding Performance</h4>
              <p className="text-gray-600">Top 10% of participants scoring ≥80%</p>
            </div>
          </div>

          <div className="mt-8 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg p-6">
            <h4 className="text-xl text-gray-900 mb-3 text-center">Additional Benefits</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <ul className="space-y-2 text-gray-700">
                <li>✓ LinkedIn-worthy certificates</li>
                <li>✓ Recognition on official website</li>
                <li>✓ Networking opportunities</li>
              </ul>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Mentorship from industry experts</li>
                <li>✓ Exposure to cutting-edge technologies</li>
                <li>✓ Career advancement opportunities</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
