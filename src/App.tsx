/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { ProtectedRoute } from './components/ProtectedRoute';
import { ScrollToTop } from './components/ScrollToTop';

// Pages
import { Home } from './pages/Home';
import { AllTools } from './pages/AllTools';
import { CategoryPage } from './pages/CategoryPage';
import { ToolDetail } from './pages/ToolDetail';
import { Pricing } from './pages/Pricing';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Dashboard } from './pages/Dashboard';
import { Favorites } from './pages/Favorites';
import { History } from './pages/History';
import { NotFound } from './pages/NotFound';

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="min-h-screen bg-[#F4EDE4] text-[#171717] font-sans selection:bg-[#E76F51] selection:text-white flex flex-col justify-between">
            <div>
              <Header />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/tools" element={<AllTools />} />
                <Route path="/tools/:categoryName" element={<CategoryPage />} />
                <Route path="/tools/:categoryName/:toolId" element={<ToolDetail />} />
                <Route path="/tools/:toolId" element={<ToolDetail />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route 
                  path="/dashboard" 
                  element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/favorites" 
                  element={
                    <ProtectedRoute>
                      <Favorites />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/history" 
                  element={
                    <ProtectedRoute>
                      <History />
                    </ProtectedRoute>
                  } 
                />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>

            <Footer />
            <GlobalSearchModal />
          </div>
        </BrowserRouter>
      </AppProvider>
    </AuthProvider>
  );
}
