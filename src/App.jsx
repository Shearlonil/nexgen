import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import NavBar from './components/NavBar';
import Home from './routes/Home';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import About from './routes/About';
import Services from './routes/Services';

// Scroll to top on route change
function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}

function App() {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <ScrollProgress />
            <NavBar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                {/* 
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/login" element={<SignIn />} />
                <Route path="/signup" element={<SignUp />} /> 
                */}
            </Routes>
            <Footer />
            <BackToTop />
        </BrowserRouter>
    )
}

export default App
