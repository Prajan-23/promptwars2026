import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AstraVoxDataProvider } from './context/AstraVoxDataContext';
import AppLayout from './components/layout/AppLayout';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import IndiaMapPage from './pages/IndiaMapPage';
import ImageryAnalysisPage from './pages/ImageryAnalysisPage';
import DamageAssessmentPage from './pages/DamageAssessmentPage';
import AgentsControlPage from './pages/AgentsControlPage';
import RescuePlanningPage from './pages/RescuePlanningPage';
import ReportsExportPage from './pages/ReportsExportPage';

export default function App() {
  return (
    <AstraVoxDataProvider>
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/map" element={<IndiaMapPage />} />
            <Route path="/imagery" element={<ImageryAnalysisPage />} />
            <Route path="/damage" element={<DamageAssessmentPage />} />
            <Route path="/agents" element={<AgentsControlPage />} />
            <Route path="/rescue" element={<RescuePlanningPage />} />
            <Route path="/reports" element={<ReportsExportPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </AstraVoxDataProvider>
  );
}
