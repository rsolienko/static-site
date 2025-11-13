import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import Recruitment from './pages/Recruitment';
import BusinessFinancing from './pages/BusinessFinancing';
import GovernmentGrants from './pages/GovernmentGrants';
import CreditRepair from './pages/CreditRepair';
import Mortgages from './pages/Mortgages';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recruitment" element={<Recruitment />} />
          <Route path="/financing" element={<BusinessFinancing />} />
          <Route path="/grants" element={<GovernmentGrants />} />
          <Route path="/credit-repair" element={<CreditRepair />} />
          <Route path="/mortgages" element={<Mortgages />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
