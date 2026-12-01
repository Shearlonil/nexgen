import { Link } from "react-router-dom";

import BubbleButton from "../../components/BubbleButton";
import Images from "../../assets/Images";

export default function About() {
    return (
        <section className="section bg-gray-50">
            <div className="container">
                <div className="row d-flex justify-content-center align-items-center">
                    {/* Image */}
                    <div className="md:col-6 sm:col-12 mb-6 md:mb-0">
                        <div className="p-5">
                            <div className="flex justify-center">
                                <div className="img-container">
                                    <img src={Images.workplace_1} alt="Nexgen workshop" className="" />
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Content */}
                    <div className="md:col-6 sm:col-12">
                        <div className="p-5">
                            <div className="section-badge">About Us</div>

                            <h2 className="section-title mb-6 lg:mb-8">
                                Where Technology Meets
                                <br />
                                <span className="text-purple-600">Craftsmanship</span>
                            </h2>

                            <p className="text-gray-600 text-base lg:text-lg xl:text-xl mb-4 lg:mb-6 leading-relaxed">
                                Founded in 2009, Nexgen has grown from a small family garage
                                to a state-of-the-art facility serving thousands of satisfied customers
                                throughout Ogun State and beyond.
                            </p>

                            <p className="text-gray-600 text-base lg:text-lg xl:text-xl mb-6 lg:mb-8 leading-relaxed">
                                Our certified technicians combine dealer-level expertise
                                with honest, transparent service. We invest in continuous training
                                and the latest diagnostic equipment to ensure your vehicle receives
                                the care it deserves.
                            </p>

                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-8 lg:gap-10 xl:gap-12 pt-8 border-t border-gray-200 mb-8 lg:mb-10">
                                <div className="stat-item">
                                    <div className="stat-number">15+</div>
                                    <div className="stat-label">Years</div>
                                </div>
                                <div className="stat-item">
                                    <div className="stat-number">8K+</div>
                                    <div className="stat-label">Vehicles</div>
                                </div>
                                <div className="stat-item">
                                    <div className="stat-number">98%</div>
                                    <div className="stat-label">Satisfaction</div>
                                </div>
                            </div>

                            <Link to="/contact">
                                <BubbleButton variant="primary">Get In Touch</BubbleButton>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
