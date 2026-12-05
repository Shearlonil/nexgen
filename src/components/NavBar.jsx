import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Drawer from 'bootstrap/js/dist/drawer'; // Import the specific module to avoid side-effect issues

import BubbleButton from "./BubbleButton";

import Images from "../assets/Images";
import { navLinks } from "../utils/data";

const NavBar = () => {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const drawerRef = useRef(null);
    
    useEffect(() => {
        const el = drawerRef.current;
        if (!el) return;

        const drawer = Drawer.getOrCreateInstance(el);

        // Sync React state if the user closes the drawer via Escape, backdrop click, or swipe
        const handleHidden = () => setIsOpen(false);
        el.addEventListener('hidden.bs.drawer', handleHidden);

        if (isOpen) {
            drawer.show();
        } else {
            drawer.hide();
        }

        return () => {
            el.removeEventListener('hidden.bs.drawer', handleHidden);
        };
    }, [isOpen]);

    const closeNavbar = async () => {
        setIsOpen(false);
    };

    return (
        <nav className="navbar md:navbar-expand bg-white sticky-top">
            <div className="container">
                <Link to="/">
                    <img src={Images.logo} alt="Logo" width={"100px"} height={"60px"} />
                </Link>
                <button onClick={() => setIsOpen(true)} className="btn-icon navbar-toggler" type="button" aria-controls="navbarDrawer" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon text-dark" aria-hidden="true"></span>
                </button>
                <dialog ref={drawerRef} className="drawer drawer-end bg-white fg-black" id="navbarDrawer" aria-labelledby="navbarDrawerLabel">
                    <div className="drawer-header d-flex justify-content-between">
                        <h5 className="drawer-title" id="navbarDrawerLabel">Menu</h5>
                        <button type="button" className="btn-close fg-black" data-bs-dismiss="drawer" aria-label="Close"></button>
                    </div>
                    <div className="drawer-body mb-2 md:mb-0">
                        <ul className="nav navbar-nav md:me-auto md:ms-auto">
                            {navLinks.map((link) => (
                                <span className="nav-item" key={link.name}>
                                    <Link
                                        onClick={() => setIsOpen(false)}
                                        to={link.href}
                                        className={`nav-link fs-xs font-medium fg-black transition-colors ${
                                        location.pathname === link.href
                                            ? "text-purple-dark fw-bold"
                                            : "text-dark hover:text-purple"
                                        }`}
                                    >
                                        {link.name}
                                    </Link>
                                </span>
                            ))}
                        </ul>
                        <div className="d-flex nav-buttons align-items-center gap-4 mb-4">
                            <Link
                                to="/login"
                                className="nav-link login-button py-3 px-6 border-2 text-dark rounded-full hover:bg-gray-50 transition-colors sm:w-100"
                                onClick={() => setIsOpen(false)}
                            >
                                Login
                            </Link>
                            <Link
                                to="/signup"
                                className="create-account-button"
                                onClick={() => setIsOpen(false)}
                            >
                                <BubbleButton variant="primary" className="create-account-button">
                                    Create Account
                                </BubbleButton>
                            </Link>
                        </div>
                    </div>
                </dialog>
            </div>
        </nav>
    )
}

export default NavBar;
