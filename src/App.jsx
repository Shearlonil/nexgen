import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

import NavBar from './components/NavBar';
import Home from './routes/Home';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import About from './routes/About';
import Services from './routes/Services';
import ServiceBooking from './routes/ServiceBooking';
import Contact from './routes/Contact';
import NotFound from './routes/NotFound';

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
        <>
            <ScrollToTop />
            <ScrollProgress />
            <NavBar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/service-booking" element={<ServiceBooking />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
                {/* 
                <Route path="/login" element={<SignIn />} />
                <Route path="/signup" element={<SignUp />} /> 
                */}
            </Routes>
            <Footer />
            <BackToTop />
			<ToastContainer />
        </>
    )
}

export default App
