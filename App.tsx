import { useState, useEffect } from 'react';
import type { PageId } from '@/lib/data';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { WhatsAppFloat, ScrollToTopButton } from '@/components/FloatingButtons';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import ProgramsPage from '@/pages/ProgramsPage';
import GalleryPage from '@/pages/GalleryPage';
import DonatePage from '@/pages/DonatePage';
import ContactPage from '@/pages/ContactPage';
import VolunteerPage from '@/pages/VolunteerPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');

  const navigate = (page: PageId) => {
    setCurrentPage(page);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'programs':
        return <ProgramsPage onNavigate={navigate} />;
      case 'gallery':
        return <GalleryPage onNavigate={navigate} />;
      case 'donate':
        return <DonatePage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage onNavigate={navigate} />;
      case 'volunteer':
        return <VolunteerPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <Navbar currentPage={currentPage} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
      <WhatsAppFloat />
      <ScrollToTopButton />
    </div>
  );
}
