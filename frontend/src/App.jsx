import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import TodoList from './pages/TodoList';
import TodoDetail from './pages/TodoDetail';

// App is just the router + the navbar wrapper
// Each route renders a separate page component - no SPA tricks
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"     element={<TodoList />} />
        <Route path="/todo" element={<TodoDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
