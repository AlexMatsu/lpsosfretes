import { Header } from './components/Header';
import { HeroNew } from './components/HeroNew';
import { Stats } from './components/Stats';
import { Apps } from './components/Apps';
import { Vehicles } from './components/Vehicles';
import { HowItWorks } from './components/HowItWorks';
import { Benefits } from './components/Benefits';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroNew />
        <Stats />
        <Apps />
        <Vehicles />
        <HowItWorks />
        <Benefits />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}