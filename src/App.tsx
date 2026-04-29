import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import WhatWeDo from './pages/WhatWeDo';
import Programmes from './pages/Programmes';
import ImpactStories from './pages/ImpactStories';
import WhatsNew from './pages/WhatsNew';
import Partner from './pages/Partner';
import Contact from './pages/Contact';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/what-we-do" element={<WhatWeDo />} />
          <Route path="/programmes" element={<Programmes />} />
          <Route path="/impact-stories" element={<ImpactStories />} />
          <Route path="/whats-new" element={<WhatsNew />} />
          <Route path="/partner" element={<Partner />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
