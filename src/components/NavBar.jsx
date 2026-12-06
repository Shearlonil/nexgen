import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Drawer from 'bootstrap/js/dist/drawer'; // Import the specific module to avoid side-effect issues

import BubbleButton from "./BubbleButton";

import Images from "../assets/Images";
import { navLinks } from "../utils/data";
import { useAuth } from "../app-context/auth-context";
import { useAuthUser } from "../app-context/user-context";
import ConfirmDialog from "./DialogBoxes/ConfirmDialog";
import { toast } from "react-toastify";
import handleErrMsg from "../utils/error-handler";
import { OrbitalLoading } from "./react-loading-indicators/Indicator";

const NavBar = () => {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const drawerRef = useRef(null);

	const { logout } = useAuth();
    const { authUser } = useAuthUser();
	const user = authUser();

	const [isLoggingOut, setIsLoggingOut] = useState(false);
	const [showConfirmModal, setShowConfirmModal] = useState(false);
	const [displayMsg, setDisplayMsg] = useState("");
    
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

	const handleCloseModal = () => {
		setShowConfirmModal(false);
	};

	const confirmLogout = () => {
		setDisplayMsg(`Logout your account?`);
		setShowConfirmModal(true);
        setIsOpen(false);
	};

	const handleLogout = async () => {
		// call logout endpoint
		try {
			setShowConfirmModal(false);
			setIsLoggingOut(true);
			// await logout();
			setIsLoggingOut(false);
		} catch (error) {
			// display error message
			toast.error(handleErrMsg(error).msg);
			setIsLoggingOut(false);
		}
	};

    return (
        <>
            <nav className="navbar lg:navbar-expand bg-white sticky-top">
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
                                {user && <Link to="" className="create-account-button" onClick={confirmLogout} >
                                    <BubbleButton variant="primary" className="create-account-button">
                                        {isLoggingOut && ( <OrbitalLoading dense color="#ffffffff" size="small" /> )}
                                        Log Out
                                    </BubbleButton>
                                </Link>}
                                {!user && <Link
                                    to="/login"
                                    className="nav-link login-button py-3 px-6 border-2 text-dark rounded-full hover:bg-gray-50 transition-colors sm:w-100"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Login
                                </Link>}
                                {!user && <Link to="/signup" className="create-account-button" onClick={() => setIsOpen(false)} >
                                    <BubbleButton variant="primary" className="create-account-button">
                                        Create Account
                                    </BubbleButton>
                                </Link>}
                            </div>
                        </div>
                    </dialog>
                </div>
            </nav>
			<ConfirmDialog
				show={showConfirmModal}
				handleClose={handleCloseModal}
				handleConfirm={handleLogout}
				message={displayMsg}
			/>
        </>
    )
}

export default NavBar;
