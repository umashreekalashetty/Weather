import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import type { LocationResult } from '../../types/weather';

interface MainLayoutProps {
  children: React.ReactNode;
  onLocationSelect?: (location: LocationResult) => void;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children, onLocationSelect }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900">
      {/* Background decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent-cyan/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-accent-violet/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 right-1/4 w-72 h-72 bg-accent-cyan/5 rounded-full blur-3xl" />
      </div>

      {/* Sidebar */}
      <Sidebar />

      {/* Header */}
      <Header onLocationSelect={onLocationSelect} />

      {/* Main content */}
      <main className="ml-64 pt-16 min-h-screen">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
