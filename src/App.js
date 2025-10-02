import React from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Footer from './components/Footer';



const App = () => (
  <div className="grid-container">
    <Navbar />
    <Home />
    <Footer />
  </div>
);

export default App;