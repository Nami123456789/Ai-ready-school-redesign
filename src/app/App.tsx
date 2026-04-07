import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { BentoGrid } from './components/BentoGrid';

export default function App() {
  return (
    <div className="size-full bg-[#0A1628] overflow-y-auto">
      <Navigation />
      <Hero />
      <BentoGrid />
    </div>
  );
}