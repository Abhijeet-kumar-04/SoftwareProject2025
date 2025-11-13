import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { RoundsSection } from './components/RoundsSection';
import { PrizesSection } from './components/PrizesSection';
import { TimelineSection } from './components/TimelineSection';
import { RegistrationSection } from './components/RegistrationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AssessmentPlatform } from './components/AssessmentPlatform';

export default function App() {
  const [showAssessment, setShowAssessment] = useState(false);

  if (showAssessment) {
    return <AssessmentPlatform onClose={() => setShowAssessment(false)} />;
  }

  return (
    <div className="min-h-screen">
      <Navbar onAssessmentClick={() => setShowAssessment(true)} />
      <main>
        <HeroSection />
        <AboutSection />
        <RoundsSection />
        <PrizesSection />
        <TimelineSection />
        <RegistrationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
