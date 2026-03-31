import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router';
import About from './About';
import Home from './Home';
import Profile from './Profile';

export default function App() {
  return (
    <BrowserRouter>
      <div>
        {/* header */}
        <nav style={{ display: 'flex', gap: '8px' }}>
          <Link to="home">
            <button>Home</button>
          </Link>
          <Link to="profile">
            <button>Profile</button>
          </Link>
          <Link to="about">
            <button>About</button>
          </Link>
        </nav>
        <Routes>
          <Route path="home" element={<Home />}></Route>
          <Route path="profile" element={<Profile />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<div>Page Not Found</div>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
