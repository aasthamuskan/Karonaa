import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import TodoList from './pages/TodoList';
import TodoDetail from './pages/TodoDetail';

// Read saved preference; default to dark if none stored
function getInitialTheme() {
  try {
    const saved = localStorage.getItem('karona-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch (_) {}
  return 'dark';
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  // Sync data-theme attribute + localStorage whenever theme changes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('karona-theme', theme); } catch (_) {}
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <BrowserRouter>
      <Navbar theme={theme} onToggle={toggleTheme} />
      <Routes>
        <Route path="/"     element={<TodoList />} />
        <Route path="/todo" element={<TodoDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
