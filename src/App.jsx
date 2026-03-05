// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import { MainLayout } from './components/layout';
import Home from './pages/Home';
import SearchSchedulePage from './pages/SearchSchedulePage';
import CompareSchedulesPage from './pages/CompareSchedulesPage';
import NotFound from './pages/NotFound';

function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/buscar" element={<SearchSchedulePage />} />
        <Route path="/comparar" element={<CompareSchedulesPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </MainLayout>
  );
}

export default App;