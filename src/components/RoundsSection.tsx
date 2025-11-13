import React, { useState } from "react";
import { CheckCircle, Code, Monitor, Trophy } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { QuestionModal } from './QuestionModal';

export function RoundsSection() {
  const [openRound, setOpenRound] = useState<null | string>(null);

  return (
    <section id="rounds" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl text-gray-900 mb-4">Competition Rounds</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Three progressive rounds designed to test your skills and find the best talent
          </p>
        </div>

        <div className="space-y-8">
          {/* Round 1 */}
          <Card className="p-8 border-l-4 border-l-blue-500 hover:shadow-xl transition">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
              <div className="flex items-center gap-4 mb-4 md:mb-0">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <Monitor className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-2xl text-gray-900">Round 1: Screening Round</h3>
                  <p className="text-gray-600">Online Assessment</p>
                </div>
              </div>
              <Badge className="bg-blue-600 w-fit">Online</Badge>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div>
                <p className="text-sm text-gray-500 mb-1">Date</p>
                <p className="text-gray-900">January 2026 (Second Week)</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Format</p>
                <p className="text-gray-900">MCQs, Aptitude & Basic Coding</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Qualification</p>
                <p className="text-gray-900">50% marks or Top 75%</p>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4">
              <h4 className="text-gray-900 mb-2">Objective</h4>
              <p className="text-gray-600">
                A comprehensive screening round to assess fundamental knowledge in programming, 
                problem-solving abilities, and logical reasoning. Top performers advance to Round 2.
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <Button variant="default" onClick={() => setOpenRound("round1")}>
                Participate
              </Button>
            </div>
          </Card>

          {/* Round 2 */}
          <Card className="p-8 border-l-4 border-l-purple-500 hover:shadow-xl transition">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
              <div className="flex items-center gap-4 mb-4 md:mb-0">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                  <Code className="w-8 h-8 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-2xl text-gray-900">Round 2: Coding Challenge</h3>
                  <p className="text-gray-600">Advanced Problem Solving</p>
                </div>
              </div>
              <Badge className="bg-purple-600 w-fit">Online</Badge>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div>
                <p className="text-sm text-gray-500 mb-1">Date</p>
                <p className="text-gray-900">February 2026 (First Week)</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Format</p>
                <p className="text-gray-900">Coding & AI/ML Problems</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Qualification</p>
                <p className="text-gray-900">Top Performers Advance</p>
              </div>
            </div>

            <div className="bg-purple-50 rounded-lg p-4">
              <h4 className="text-gray-900 mb-2">Objective</h4>
              <p className="text-gray-600">
                Tackle complex problem statements focused on coding challenges and AI/ML applications. 
                Demonstrate your ability to design efficient algorithms and implement cutting-edge solutions.
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <Button variant="default" onClick={() => setOpenRound("round2")}>
                Participate
              </Button>
            </div>
          </Card>

          {/* Round 3 */}
          <Card className="p-8 border-l-4 border-l-amber-500 hover:shadow-xl transition">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
              <div className="flex items-center gap-4 mb-4 md:mb-0">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center">
                  <Trophy className="w-8 h-8 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-2xl text-gray-900">Round 3: Final Hackathon</h3>
                  <p className="text-gray-600">On-Campus Competition</p>
                </div>
              </div>
              <Badge className="bg-amber-600 w-fit">Offline @ NIT Silchar</Badge>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div>
                <p className="text-sm text-gray-500 mb-1">Date</p>
                <p className="text-gray-900">February 2026 (Last Week)</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Venue</p>
                <p className="text-gray-900">NIT Silchar, Assam</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Format</p>
                <p className="text-gray-900">Real-time Hackathon</p>
              </div>
            </div>

            <div className="bg-amber-50 rounded-lg p-4 mb-6">
              <h4 className="text-gray-900 mb-2">Objective</h4>
              <p className="text-gray-600">
                The ultimate test! Compete live at NIT Silchar campus with real-time problem-solving challenges. 
                Work with your team to create innovative solutions under time constraints.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border border-amber-200">
                <h4 className="text-gray-900 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-amber-600" />
                  Included Benefits
                </h4>
                <ul className="space-y-2 text-gray-600">
                  <li>• Free accommodation during the event</li>
                  <li>• Local sightseeing opportunities</li>
                  <li>• Academic interaction sessions</li>
                  <li>• Conference Gala Dinner</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-4 border border-amber-200">
                <h4 className="text-gray-900 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-amber-600" />
                  Event Highlights
                </h4>
                <ul className="space-y-2 text-gray-600">
                  <li>• Live mentorship from experts</li>
                  <li>• Networking with peers nationwide</li>
                  <li>• Industry exposure</li>
                  <li>• Award ceremony</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>

        <div className="mt-12 bg-gray-100 rounded-xl p-8">
          <h3 className="text-2xl text-gray-900 mb-4">Eligibility Criteria</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-gray-900 mb-3">Team Composition</h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Teams of up to 3 members</li>
                <li>• Students from UG/PG/PhD backgrounds</li>
                <li>• All team members must be currently enrolled students</li>
              </ul>
            </div>
            <div>
              <h4 className="text-gray-900 mb-3">Requirements</h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Valid student ID required</li>
                <li>• All team members must register</li>
                <li>• Familiarity with programming and AI/ML concepts</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <QuestionModal
        open={openRound !== null}
        round={openRound}
        onClose={() => setOpenRound(null)}
      />
    </section>
  );
}
