/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AudioProvider } from './context/AudioContext';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ToolkitSection } from './components/ToolkitSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { JourneySection } from './components/JourneySection';
import { MusicSection } from './components/MusicSection';
import { ContactSection } from './components/ContactSection';
import { FloatingPlayButton } from './components/FloatingPlayButton';
import { MiniMusicPlayer } from './components/MiniMusicPlayer';
import { ConnectModal } from './components/ConnectModal';
import { useScrollSpy } from './hooks/useScrollSpy';

function MainApp() {
  const [connectModalOpen, setConnectModalOpen] = useState(false);
  const activeSection = useScrollSpy();
  const { isFading } = useLanguage();

  return (
    <div
      className={`min-h-screen bg-[#F7F2EA] text-[#0F1D3A] flex flex-col font-sans selection:bg-[#F2C94C] selection:text-[#0F1D3A] transition-opacity duration-200 ${
        isFading ? 'opacity-40' : 'opacity-100'
      }`}
    >
      {/* Scroll progress bar */}
      <ScrollProgress />

      {/* Sticky header */}
      <Navbar
        activeSection={activeSection}
        onOpenConnect={() => setConnectModalOpen(true)}
      />

      {/* Main content sections */}
      <main className="flex-1">
        <Hero onOpenConnect={() => setConnectModalOpen(true)} />
        <AboutSection />
        <ToolkitSection />
        <SelectedWorkSection />
        <JourneySection />
        <MusicSection />
        <ContactSection />
      </main>

      {/* Floating Music Elements */}
      <FloatingPlayButton />
      <MiniMusicPlayer />

      {/* Global Connect Modal */}
      <ConnectModal
        isOpen={connectModalOpen}
        onClose={() => setConnectModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AudioProvider>
        <MainApp />
      </AudioProvider>
    </LanguageProvider>
  );
}
