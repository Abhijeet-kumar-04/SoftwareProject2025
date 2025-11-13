import { Calendar, MapPin, Users } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroSection() {
  const scrollToRegister = () => {
    const element = document.getElementById('register');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-16">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800 opacity-95"></div>
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1649451844813-3130d6f42f8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBoYWNrYXRob24lMjBjb21wZXRpdGlvbnxlbnwxfHx8fDE3NjI3NTY5NzR8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Hackathon"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="inline-block mb-4 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
          <p className="text-white">National Institute of Technology, Silchar</p>
        </div>
        
        <h1 className="text-5xl md:text-7xl text-white mb-6">
          Hackathon 2026
        </h1>
        
        <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
          A National-Level Coding Competition showcasing innovation in AI, ML, and emerging technologies
        </p>

        <div className="flex flex-wrap justify-center gap-6 mb-12 text-white">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg">
            <Calendar className="w-5 h-5" />
            <span>Jan - Feb 2026</span>
          </div>
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg">
            <MapPin className="w-5 h-5" />
            <span>NIT Silchar, Assam</span>
          </div>
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg">
            <Users className="w-5 h-5" />
            <span>Teams of 3</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            onClick={scrollToRegister}
            size="lg" 
            className="bg-white text-blue-900 hover:bg-blue-50 px-8 py-6 text-lg"
          >
            Register Your Team
          </Button>
          <Button 
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            size="lg" 
            variant="outline" 
            className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg"
          >
            Learn More
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <h3 className="text-3xl text-white mb-2">₹1,20,000</h3>
            <p className="text-blue-100">Total Prize Pool</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <h3 className="text-3xl text-white mb-2">3 Rounds</h3>
            <p className="text-blue-100">Progressive Competition</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <h3 className="text-3xl text-white mb-2">National</h3>
            <p className="text-blue-100">Pan-India Participation</p>
          </div>
        </div>
      </div>
    </section>
  );
}
