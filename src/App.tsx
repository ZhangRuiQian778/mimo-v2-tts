import { HeroSection } from './components/HeroSection';
import { TtsWorkbench } from './components/TtsWorkbench';

export default function App() {
  return (
    <div className="app-shell">
      <main className="app-main">
        <HeroSection />
        <TtsWorkbench />
      </main>
    </div>
  );
}
