import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from 'react-router';
import Home from './components/page/Home';
import StudentsPage from './components/page/Students';

const router = createBrowserRouter(
  createRoutesFromElements([
    <Route path="/" element={<Home />} />,
    <Route path="/students" element={<StudentsPage />} />,
  ]),
);

export default function App() {
  return <RouterProvider router={router} />;
}
