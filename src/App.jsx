import { BrowserRouter, Routes, Route, Outlet } from 'react-router';
import Home from './components/page/Home';
import StudentsPage from './components/page/Students';
import Appbar from './components/organisms/Appbar';
import About from './components/page/About';
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Root />}>
          <Route index path="/home" element={<Home />}></Route>
          <Route path="/students" element={<StudentsPage />}></Route>
          <Route path="/about" element={<About />}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

function Root() {
  return (
    <div>
      <Appbar></Appbar>
      <Outlet />
    </div>
  );
}
