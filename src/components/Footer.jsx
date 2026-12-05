import { Link } from "react-router-dom";
import Images from "../assets/Images";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="py-12 md:py-16">
                    <div className="row">
                        {/* Brand */}
                        <div className="sm:col-12 md:col-6 lg:col-3 gap-8 mb-8">
                            <div className="d-flex align-items-center gap-3 mb-4">
                                <span className="fw-bold fs-md tracking-tight">
                                    NEXGEN
                                </span>
                            </div>
                            <p className="fs-xs mb-4">
                                Premium auto repair and diagnostics. Expert technicians 
                                delivering quality service with transparency and care.
                            </p>
                        </div>

                        {/* Quick Links */}
                        <div className="sm:col-12 md:col-6 lg:col-3 gap-8 mb-8">
                            <h4 className="font-bold fs-xs mb-4 fw-bold">Quick Links</h4>
                            <div className="d-flex flex-column gap-4">
                                <Link to="/services" className="nav-link fs-xs text-white font-medium transition-colors">
                                    Services
                                </Link>
                                <Link to="/about" className="nav-link fs-xs text-white font-medium transition-colors">
                                    About Us
                                </Link>
                                <Link to="/contact" className="nav-link fs-xs text-white font-medium transition-colors">
                                    Contact
                                </Link>
                            </div>
                        </div>

                        {/* Contact */}
                        <div className="sm:col-12 md:col-6 lg:col-3 mb-8">
                            <h4 className="fw-bold fs-xs mb-4">Contact</h4>
                            <div className="d-flex flex-column gap-4 fs-sm">
                                <span className="">Olorunsogo, Abeokuta 111101, Ogun State</span>
                                <a href="tel:08125501550" className="nav-link fs-xs text-white font-medium transition-colors">
                                    08125501550
                                </a>
                                <a href="mailto:service@nexgenauto.ng" className="nav-link fs-xs text-white font-medium transition-colors">
                                    service@nexgenauto.ng
                                </a>
                            </div>
                        </div>

                        {/* Hours */}
                        <div className="sm:col-12 md:col-6 lg:col-3 mb-8">
                            <h4 className="fw-bold fs-xs mb-4">Hours</h4>
                            <div className="space-y-1 fs-sm">
                                <p>Mon - Fri: 7:30 AM - 6:00 PM</p>
                                <p>Saturday: 8:00 AM - 4:00 PM</p>
                                <p>Sunday: Closed</p>
                            </div>
                        </div>
                    </div>

                    {/* Bottom */}
                    <div className="pt-6 border-t border-white/30 d-flex flex-column md:flex-row justify-content-between align-items-center gap-4">
                        <p className="text-sm text-white/80 font-medium">
                            © {currentYear} Nexgen Auto. All rights reserved.
                        </p>
                        <span className="d-flex gap-2 justify-content-center align-items-center">
                            <p className="text-center small mb-0 fw-bold">
                                Powered By 
                            </p>
                            <a href="https://www.gctechies.com" target={"_blank"}>
                                <img src={Images.gct_logo} alt="" width={98}/>
                            </a>
                        </span>
                        <div className="d-flex gap-6 text-sm">
                            <Link to="/services" className="nav-link text-white hover:text-white font-medium transition-colors">Services</Link>
                            <Link to="/about" className="nav-link text-white hover:text-white font-medium transition-colors">About</Link>
                            <Link to="/contact" className="nav-link text-white hover:text-white font-medium transition-colors">Contact</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
