import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import TopStats from "./components/TopStats";

import QuotesPage from "./pages/QuotesPage";
import ChartPage from "./pages/ChartPage";
import TradingPage from "./pages/TradingPage";
import HistoryPage from "./pages/HistoryPage";
import PremiumPage from "./pages/PremiumPage";
import NewsPage from "./pages/NewsPage";

import "./App.css";

export default function App() {
  return (
    <Router>
      <div className="dashboard-bg">
        <div className="dashboard-container">
          <Sidebar />
          <main className="main-content">
            <TopStats />
            <Routes>
              <Route path="/" element={<Navigate to="/quotes" />} />
              <Route path="/quotes" element={<QuotesPage />} />
              <Route path="/chart" element={<ChartPage />} />
              <Route path="/trading" element={<TradingPage />} />
              <Route path="/history" element={<HistoryPage />} />
              <Route path="/premium" element={<PremiumPage />} />
              <Route path="/news" element={<NewsPage />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}
