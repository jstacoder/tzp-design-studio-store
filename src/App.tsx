import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicePackages } from './components/ServicePackages';
import { Portfolio } from './components/Portfolio';
import { Process } from './components/Process';
import { QuoteForm } from './components/QuoteForm';
import { Footer } from './components/Footer';

function App() {
  const [quoteFormOpen, setQuoteFormOpen] = useState(false);
  const [selectedPackageId, setSelectedPackageId] = useState<string | undefined>();

  const handleSelectPackage = (packageId: string) => {
    setSelectedPackageId(packageId);
    setQuoteFormOpen(true);
  };

  const handleGetStarted = () => {
    document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContactClick = () => {
    setSelectedPackageId(undefined);
    setQuoteFormOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onContactClick={handleContactClick} />
      <div className="pt-16">
        <Hero onGetStarted={handleGetStarted} />
        <ServicePackages onSelectPackage={handleSelectPackage} />
        <Portfolio />
        <Process />
        <Footer />
      </div>
      <QuoteForm
        isOpen={quoteFormOpen}
        onClose={() => setQuoteFormOpen(false)}
        selectedPackageId={selectedPackageId}
      />
    </div>
  );
}

export default App;
