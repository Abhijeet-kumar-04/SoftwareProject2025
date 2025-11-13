import { Award, Globe, TrendingUp } from 'lucide-react';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl text-gray-900 mb-4">About NIT Silchar</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            One of India's premier technical institutions, dedicated to excellence in education, research, and innovation
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1633111126270-f50f378fde68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwY2FtcHVzJTIwdW5pdmVyc2l0eXxlbnwxfHx8fDE3NjI3NTY5NzR8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="NIT Silchar Campus"
              className="rounded-lg shadow-2xl w-full"
            />
          </div>
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl text-gray-900 mb-4">Legacy of Excellence</h3>
              <p className="text-gray-600 mb-4">
                Established in 1967 as a Regional Engineering College, NIT Silchar was upgraded to National Institute of Technology in 2002 and declared an Institute of National Importance under the NIT Act of 2007.
              </p>
              <p className="text-gray-600">
                With over 50 years of academic excellence, NIT Silchar has been at the forefront of producing skilled technocrats and researchers who contribute significantly to industry and academia.
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-6 border-t-4 border-t-blue-600 hover:shadow-lg transition">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Award className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl text-gray-900 mb-3">Top Rankings</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• NIRF Engineering Ranking: 40 (2024)</li>
              <li>• NIRF Overall Ranking: 92 (2024)</li>
              <li>• Green Metric Global: 205 (2022)</li>
            </ul>
          </Card>

          <Card className="p-6 border-t-4 border-t-purple-600 hover:shadow-lg transition">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Globe className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl text-gray-900 mb-3">Global Recognition</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• QS Asia Ranking: 541 (2025)</li>
              <li>• International collaborations</li>
              <li>• Global research partnerships</li>
            </ul>
          </Card>

          <Card className="p-6 border-t-4 border-t-indigo-600 hover:shadow-lg transition">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="text-xl text-gray-900 mb-3">Research Hub</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Advanced tech research center</li>
              <li>• AI/ML innovation lab</li>
              <li>• Industry partnerships</li>
            </ul>
          </Card>
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 text-white">
          <h3 className="text-3xl mb-4">Event Objectives</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-xl mb-3">🎯 Our Goals</h4>
              <ul className="space-y-2">
                <li>• Encourage innovation in AI/ML-driven solutions</li>
                <li>• Foster collaborative problem-solving</li>
                <li>• Identify top talent and creative thinkers</li>
                <li>• Provide real-life problem-solving exposure</li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl mb-3">💡 What You'll Gain</h4>
              <ul className="space-y-2">
                <li>• Platform to showcase coding skills</li>
                <li>• Networking with tech enthusiasts</li>
                <li>• Mentorship from industry experts</li>
                <li>• Recognition at national level</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
