import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Qualiply from './pages/Qualiply';
import Tivora from './pages/Tivora';
import Footer from './components/Footer'; // Import it here
import Bespoke from './pages/Bespoke';
import Legal from './pages/Legal'; // Import the Legal component
import Navbar from './components/Navbar'; // Import the Navbar component
// Component that handles the scroll reset logic
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      {/* Place ScrollToTop inside Router but outside Routes */}
      <ScrollToTop />
            <Navbar /> {/* Add it here */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/qualiply" element={<Qualiply />} />
        <Route path="/tivora" element={<Tivora />} />
        <Route path="/bespoke" element={<Bespoke />} /> {/* Add this line */}
        <Route path="/privacy" element={
  <Legal title="Privacy Policy">
    <p>OmniWeb.tech is a static informational website. We do not use cookies, tracking pixels, or any form of data collection on this site.</p>
    <p>If you contact us via email, your address is used only to respond to your inquiry and is never shared or added to marketing lists.</p>
  </Legal>
} />

<Route path="/terms" element={
  <Legal title="Terms of Service">
    <p>All code, designs, and content on OmniWeb.tech are the intellectual property of OmniWeb LLC.</p>
    <p>Portfolio links to client projects are provided for demonstration. OmniWeb is not responsible for the content or privacy practices of these external sites.</p>
  </Legal>
} />

      </Routes>
      <Footer /> 
    </Router>
  );
}

export default App;
