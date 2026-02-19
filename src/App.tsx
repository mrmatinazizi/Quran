import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/Layout';
import Home from './pages/Home';
import QuranList from './pages/QuranList';
import SurahView from './pages/SurahView';
import HadithList from './pages/HadithList';
import DhikrList from './pages/DhikrList';
import About from './pages/About';

function App() {
  return (
    <HelmetProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quran" element={<QuranList />} />
            <Route path="/quran/:id" element={<SurahView />} />
            <Route path="/hadith" element={<HadithList />} />
            <Route path="/dhikr" element={<DhikrList />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </Layout>
      </Router>
    </HelmetProvider>
  );
}

export default App;
