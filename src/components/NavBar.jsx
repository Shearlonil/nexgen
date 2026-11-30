import { Link, useLocation } from "react-router-dom";

import BubbleButton from "./BubbleButton";

import Images from "../assets/Images";

const NavBar = () => {

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Services", href: "/services" },
        { name: "About", href: "/about" },
        { name: "Contact", href: "/contact" },
    ];
    
    return (
        <nav className="navbar md:navbar-expand bg-white sticky-top">
            <div className="container">
                <Link to="/">
                    <img src={Images.logo} alt="Logo" width={"100px"} height={"60px"} />
                </Link>
                <button className="btn-icon navbar-toggler fg-black" type="button" data-bs-toggle="drawer" data-bs-target="#navbarDrawer" aria-controls="navbarDrawer" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon" aria-hidden="true"></span>
                </button>
                <dialog className="drawer drawer-end bg-white fg-black" id="navbarDrawer" aria-labelledby="navbarDrawerLabel">
                    <div className="drawer-header">
                        <h5 className="drawer-title" id="navbarDrawerLabel">Menu</h5>
                        <button type="button" className="btn-close fg-black" data-bs-dismiss="drawer" aria-label="Close"></button>
                    </div>
                    <div className="drawer-body mb-2 md:mb-0">
                        <ul className="nav navbar-nav sm:me-auto sm:ms-auto">
                            {navLinks.map((link) => (
                                <span className="nav-item" key={link.name}>
                                    <Link
                                        to={link.href}
                                        className={`nav-link text-sm font-medium fg-black transition-colors ${
                                        location.pathname === link.href
                                            ? "text-purple-dark fw-bold"
                                            : "text-gray hover:text-purple"
                                        }`}
                                    >
                                        {link.name}
                                    </Link>
                                </span>
                            ))}
                        </ul>
                        <div>
                            {/* <Link
                                to="/login"
                                className="w-full text-center py-3 px-6 border-2 border-gray-300 text-gray-700 font-medium rounded-full hover:bg-gray-50 transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Login
                            </Link> */}
                            <Link
                                to="/signup"
                                // onClick={() => setMobileMenuOpen(false)}
                            >
                                <BubbleButton variant="primary" className="w-100">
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
