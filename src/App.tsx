import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import BottomNav from './components/BottomNav';
import Dashboard from './pages/Dashboard';
import LessonsPage from './pages/LessonsPage';
import LessonPage from './pages/LessonPage';
import PracticePage from './pages/PracticePage';
import PracticeRun from './pages/PracticeRun';
import FlashcardsPage from './pages/FlashcardsPage';
import GrammarPage from './pages/GrammarPage';
import GrammarDetail from './pages/GrammarDetail';
import ConversationsPage from './pages/ConversationsPage';
import ConversationDetail from './pages/ConversationDetail';
import AudioPage from './pages/AudioPage';
import ProgressPage from './pages/ProgressPage';
import MorePage from './pages/MorePage';
import ReviewListPage from './pages/ReviewListPage';
import ConversationBasicsPage from './pages/ConversationBasicsPage';
import MnemonicsPage from './pages/MnemonicsPage';
import SentenceStructurePage from './pages/SentenceStructurePage';
import OfflineBadge from './components/OfflineBadge';

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  const fullscreen = pathname.startsWith('/les/') || pathname.startsWith('/oefen/');

  return (
    <div className="mx-auto flex min-h-dvh max-w-xl flex-col">
      <OfflineBadge />
      <main className={`flex-1 px-4 safe-top ${fullscreen ? 'pb-6' : 'pb-28'}`}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/lessen" element={<LessonsPage />} />
          <Route path="/les/:id" element={<LessonPage />} />
          <Route path="/oefenen" element={<PracticePage />} />
          <Route path="/oefen/:mode" element={<PracticeRun />} />
          <Route path="/kaarten" element={<FlashcardsPage />} />
          <Route path="/grammatica" element={<GrammarPage />} />
          <Route path="/grammatica/:id" element={<GrammarDetail />} />
          <Route path="/gesprekken" element={<ConversationsPage />} />
          <Route path="/gesprekken/:id" element={<ConversationDetail />} />
          <Route path="/audio" element={<AudioPage />} />
          <Route path="/voortgang" element={<ProgressPage />} />
          <Route path="/meer" element={<MorePage />} />
          <Route path="/controle" element={<ReviewListPage />} />
          <Route path="/gespreksbasis" element={<ConversationBasicsPage />} />
          <Route path="/ezelsbruggetjes" element={<MnemonicsPage />} />
          <Route path="/zinsbouw" element={<SentenceStructurePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!fullscreen && <BottomNav />}
    </div>
  );
}
