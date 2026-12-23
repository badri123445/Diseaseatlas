import { Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import DiseaseExplorer from './pages/DiseaseExplorer';
import DiseaseDetail from './pages/DiseaseDetail';
import Timeline from './pages/Timeline';
import Outbreaks from './pages/Outbreaks';
import Treatments from './pages/Treatments';
import Pathogens from './pages/Pathogens';
import Biotechnology from './pages/Biotechnology';
import Research from './pages/Research';
import AIAssistant from './pages/AIAssistant';
import Compare from './pages/Compare';
import Saved from './pages/Saved';
import Settings from './pages/Settings';
import Help from './pages/Help';
import Search from './pages/Search';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/diseases" element={<DiseaseExplorer />} />
        <Route path="/diseases/:id" element={<DiseaseDetail />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/outbreaks" element={<Outbreaks />} />
        <Route path="/treatments" element={<Treatments />} />
        <Route path="/pathogens" element={<Pathogens />} />
        <Route path="/biotechnology" element={<Biotechnology />} />
        <Route path="/research" element={<Research />} />
        <Route path="/assistant" element={<AIAssistant />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/help" element={<Help />} />
        <Route path="/search" element={<Search />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
