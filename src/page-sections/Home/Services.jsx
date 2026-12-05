import { Link } from "react-router-dom";
import BubbleButton from "../../components/BubbleButton";
import { services } from "../../utils/data";

export default function Services() {
    return (
        <section className="section bg-white">
            <div className="container">
                <div className="d-flex flex-column md:flex-row md:align-items-end md:justify-content-between gap-3 lg:gap-4 xl:gap-6 mb-4 lg:mb-6 xl:mb-8">
                    <div>
                        <div className="section-badge">What We Do</div>
                        <h6 className="fs-lg fw-semibold mb-3">Our Services Include but not limited to:</h6>
                    </div>
                    <Link to="/contact" className="sm:d-none md:d-block d-none">
                        <BubbleButton variant="primary">Book a Service</BubbleButton>
                    </Link>
                </div>

                <div className="row g-10 mb-4">
                    {services.map((service) => (
                        <div key={service.title} className="col-12 md:col-6 lg:col-4">
                            <div className="card w-100 custom-card fg-black h-100">
                                <div className="card-body">
                                    <img src={service.image} alt={service.category} className="img-container w-100" loading="lazy" width="400" height="270" />
                                    <span className="px-3 py-1 bg-purple text-purple fs-xs lg:fs-sm fw-semibold rounded-pill mb-4">
                                        {service.category}
                                    </span>
                                    <h3 className="fs-lg fw-semibold mb-3">{service.title}</h3>
                                    <p className="fs-sm mb-6 fw-lighter flex-grow-1">
                                        {service.description}
                                    </p>
                                    <Link to="/service-booking">
                                        <BubbleButton variant="primary" className="w-100">Book Now</BubbleButton>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
