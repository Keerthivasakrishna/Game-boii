import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import GamePage from './pages/GamePage';
import About from './pages/About';
import './styles/global.css';
import './styles/retro.css';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/play/:gameId" element={<GamePage />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}
