import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import Dashboard from './pages/Dashboard';
import Current from './pages/Current';
import Forecast from './pages/Forecast';
import Historical from './pages/Historical';
import Marine from './pages/Marine';
import Locations from './pages/Locations';
import type { LocationResult } from './types/weather';

function App() {
  const [selectedLocation, setSelectedLocation] = useState<string>('London');

  const handleLocationSelect = (location: LocationResult) => {
    setSelectedLocation(location.name);
  };

  return (
    <Router>
      <MainLayout onLocationSelect={handleLocationSelect}>
        <Routes>
          <Route path="/" element={<Dashboard selectedLocation={selectedLocation} />} />
          <Route path="/current" element={<Current />} />
          <Route path="/forecast" element={<Forecast />} />
          <Route path="/historical" element={<Historical />} />
          <Route path="/marine" element={<Marine />} />
          <Route path="/locations" element={<Locations />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
