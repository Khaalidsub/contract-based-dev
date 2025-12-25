import { Routes, Route, Link } from 'react-router-dom';
import NxWelcome from './nx-welcome';
import { ApiData } from '../components/ApiData';

export function App() {
  return (
    <div>
      <nav className="p-4 bg-gray-800 text-white">
        <Link to="/" className="mr-4">
          Home
        </Link>
        <Link to="/api">API Data</Link>
      </nav>

      <Routes>
        <Route path="/" element={<NxWelcome title="frontend" />} />
        <Route path="/api" element={<ApiData />} />
      </Routes>
    </div>
  );
}

export default App;
