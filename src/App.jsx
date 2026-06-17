import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { DashboardLayout } from './components/DashboardLayout';
import { Home } from './pages/Home';
import { Registry } from './pages/Registry';
import { BullIndex } from './pages/BullIndex';
import { FarmerDashboard } from './pages/FarmerDashboard';
import { Placeholder } from './pages/Placeholder';
import { VetDashboard } from './pages/VetDashboard';
import { AnimalProfile } from './pages/AnimalProfile';
import { RegisterAnimal } from './pages/RegisterAnimal';
import { Rewards } from './pages/Rewards';
import { MyAnimals } from './pages/MyAnimals';
import { ScrollToTop } from './components/ScrollToTop';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Public Routes with standard Layout */}
        <Route path="/*" element={
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<FarmerDashboard />} />
              <Route path="/dashboard/animals" element={<MyAnimals />} />
              <Route path="/dashboard/records" element={<Placeholder title="Milk & Records" />} />
              <Route path="/dashboard/health" element={<Placeholder title="Health" />} />
              <Route path="/dashboard/breeding" element={<Placeholder title="Breeding" />} />
              <Route path="/dashboard/market" element={<Placeholder title="Market" />} />
              <Route path="/registry" element={<Registry />} />
              <Route path="/registry/animal/:id" element={<AnimalProfile />} />
              <Route path="/bull-index" element={<BullIndex />} />
              <Route path="/rewards" element={<Rewards />} />
              <Route path="/vets" element={<VetDashboard />} />
              <Route path="/register-animal" element={<RegisterAnimal />} />
            </Routes>
          </Layout>
        } />
      </Routes>
    </Router>
  );
}

export default App;
