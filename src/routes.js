import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Therapists from './pages/Therapists';
import Activities from './pages/Activities';

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/profile" element={<Profile />} />
    <Route path="/therapists" element={<Therapists />} />
    <Route path="/activities" element={<Activities />} />
  </Routes>
);

export default AppRoutes;
