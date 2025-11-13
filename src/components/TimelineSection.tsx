import { Calendar, Clock } from 'lucide-react';
import { Card } from './ui/card';

export function TimelineSection() {
  const timeline = [
    {
      date: 'November 10 - December 30, 2025',
      title: 'Registration Period',
      description: 'Register your team online. Registration fee: ₹2,000 per team',
      status: 'current',
      color: 'blue'
    },
    {
      date: 'December 30, 2025',
      title: 'Registration Deadline',
      description: 'Last date to register your team for the competition',
      status: 'upcoming',
      color: 'red'
    },
    {
      date: 'January 2026 (Second Week)',
      title: 'Round 1: Screening',
      description: 'Online MCQs, aptitude, and basic coding questions',
      status: 'upcoming',
      color: 'purple'
    },
    {
      date: 'February 2026 (First Week)',
      title: 'Round 2: Coding Challenge',
      description: 'Online coding problems based on AI/ML applications',
      status: 'upcoming',
      color: 'indigo'
    },
    {
      date: 'February 2026 (Last Week)',
      title: 'Round 3: Final Hackathon',
      description: 'Offline competition at NIT Silchar campus',
      status: 'upcoming',
      color: 'amber'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-500 border-blue-200',
      red: 'bg-red-500 border-red-200',
      purple: 'bg-purple-500 border-purple-200',
      indigo: 'bg-indigo-500 border-indigo-200',
      amber: 'bg-amber-500 border-amber-200'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <section id="timeline" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl text-gray-900 mb-4">Event Timeline</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Important dates and milestones for Hackathon 2026
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gray-200"></div>

          <div className="space-y-12">
            {timeline.map((event, index) => (
              <div key={index} className={`relative ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex flex-col md:flex md:items-center`}>
                {/* Timeline dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full border-4 border-white bg-blue-600 z-10"></div>

                {/* Content */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
                  <Card className={`p-6 hover:shadow-xl transition border-l-4 ${getColorClasses(event.color)}`}>
                    <div className="flex items-center gap-2 mb-3 md:justify-end">
                      <Calendar className="w-5 h-5 text-gray-500" />
                      <p className="text-gray-500">{event.date}</p>
                    </div>
                    <h3 className="text-2xl text-gray-900 mb-2">{event.title}</h3>
                    <p className="text-gray-600">{event.description}</p>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-8">
          <Card className="p-6 bg-blue-50 border-blue-200">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-6 h-6 text-blue-600" />
              <h3 className="text-xl text-gray-900">Important Reminder</h3>
            </div>
            <p className="text-gray-700">
              Registration closes on December 30, 2025. Make sure to complete your team registration 
              and payment before the deadline to secure your spot in the competition.
            </p>
          </Card>

          <Card className="p-6 bg-purple-50 border-purple-200">
            <div className="flex items-center gap-3 mb-4">
              <Calendar className="w-6 h-6 text-purple-600" />
              <h3 className="text-xl text-gray-900">Stay Updated</h3>
            </div>
            <p className="text-gray-700">
              Registered participants will receive email notifications about round dates, 
              problem statements, and other important updates. Keep checking your inbox regularly.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
