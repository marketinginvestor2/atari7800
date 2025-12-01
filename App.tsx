import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Compatibility } from './components/Compatibility';
import { Specs } from './components/Specs';
import { AccessoriesPage } from './components/Accessories';
import { ContactPage, ManualsPage, WarrantyPage } from './components/Support';
import { PrivacyPage, TermsPage, DisclosurePage } from './components/Legal';

// Home Page Component
const Home = () => (
  <>
    <Hero />
    <Features />
    <Compatibility />
    <Specs />
  </>
);

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/accessories" element={<AccessoriesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/manuals" element={<ManualsPage />} />
          <Route path="/warranty" element={<WarrantyPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/disclosure" element={<DisclosurePage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;