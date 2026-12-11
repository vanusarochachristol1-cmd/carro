import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { GalleryProvenanceSection } from './components/GalleryProvenanceSection';
import { SpecsSection } from './components/SpecsSection';
import { ProcessProofSection } from './components/ProcessProofSection';
import { ConversionFooter } from './components/ConversionFooter';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F5] text-[#111214]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <GalleryProvenanceSection />
        <SpecsSection />
        <ProcessProofSection />
      </main>
      <ConversionFooter />
    </div>
  );
}
