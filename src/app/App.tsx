import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { TourismPage } from './components/TourismPage';
import { StateDetailPage } from './components/StateDetailPage';
import { OfficeCulturePage } from './components/OfficeCulturePage';
import { ChatbotPage } from './components/ChatbotPage';
import { CommunityPage } from './components/CommunityPage';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tourism" element={<TourismPage />} />
          <Route path="/tourism/:stateId" element={<StateDetailPage />} />
          <Route path="/office-culture" element={<OfficeCulturePage />} />
          <Route path="/chatbot" element={<ChatbotPage />} />
          <Route path="/community" element={<CommunityPage />} />
        </Routes>
      </div>
    </Router>
  );
}
