import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ProgressProvider } from "./lib/progress.jsx";
import Layout from "./components/Layout.jsx";
import HomePage from "./pages/HomePage.jsx";
import CenterPage from "./pages/CenterPage.jsx";
import TopicPage, { ChapterPage } from "./pages/TopicPage.jsx";
import SkillTreePage from "./pages/SkillTreePage.jsx";
import KraefteRechner from "./tools/KraefteRechner.jsx";
import SkizzierBoard from "./tools/SkizzierBoard.jsx";
import UWertRechner from "./tools/UWertRechner.jsx";
import RegelwerkQuiz from "./tools/RegelwerkQuiz.jsx";

export default function App() {
  return (
    <ProgressProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/center/:centerId" element={<CenterPage />} />
            <Route path="/topic/:topicId" element={<TopicPage />} />
            <Route path="/topic/:topicId/chapter/:chapterIdx" element={<ChapterPage />} />
            <Route path="/skill-tree" element={<SkillTreePage />} />
            <Route path="/tools/kraefte-rechner" element={<KraefteRechner />} />
            <Route path="/tools/skizzier-board" element={<SkizzierBoard />} />
            <Route path="/tools/u-wert-rechner" element={<UWertRechner />} />
            <Route path="/tools/regelwerk-quiz" element={<RegelwerkQuiz />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ProgressProvider>
  );
}
