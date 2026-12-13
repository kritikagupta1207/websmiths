import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Work from './components/Work';
import Packages from './components/Packages';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [prefillContext, setPrefillContext] = useState(null);

  const handleSelectPackage = (pkg) => {
    setPrefillContext({
      label: `${pkg.name} Package (${pkg.pricePrefix} ${pkg.price})`,
      service: pkg.suggestedService,
      note: `Interested in the ${pkg.name} package (${pkg.pricePrefix} ${pkg.price}). Here is what our business needs: `,
    });
  };

  const handleSelectService = (serviceTitle) => {
    const validOption = [
      'Website Design',
      'Frontend Development',
      'Full-Stack Development',
    ].includes(serviceTitle)
      ? serviceTitle
      : 'Not Sure Yet';

    setPrefillContext({
      label: serviceTitle,
      service: validOption,
      note: `Enquiring about ${serviceTitle}: `,
    });
  };

  const handleSelectProjectConcept = (projectName) => {
    setPrefillContext({
      label: `Inspired by ${projectName} (Concept)`,
      service: 'Website Design',
      note: `We liked the visual direction of the ${projectName} concept and want to build something tailored for our business: `,
    });
  };

  return (
    <div className="app-shell">
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Services onSelectService={handleSelectService} />
        <Work onSelectProjectConcept={handleSelectProjectConcept} />
        <Packages onSelectPackage={handleSelectPackage} />
        <Process />
        <Contact
          prefillContext={prefillContext}
          onClearPrefill={() => setPrefillContext(null)}
        />
      </main>
      <Footer />
    </div>
  );
}
