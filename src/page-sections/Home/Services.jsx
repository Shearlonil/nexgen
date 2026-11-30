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
                        <h2 className="section-title">Services</h2>
                    </div>
                    <Link to="/contact">
                        <BubbleButton variant="primary">Book a Service</BubbleButton>
                    </Link>
                </div>

                <div className="row g-4 lg:g-5 g-xl-6 mb-4 lg:mb-6 mb-xl-8">
                    {services.map((service) => (
                        <div key={service.title} className="col-12 md:col-4 flex-column">
                            <div className="card w-100 custom-card fg-black">
                                <div className="card-body">
                                    <img src={service.image} alt={service.category} className="img-container w-100" loading="lazy" width="400" height="270" />
                                    <span className="px-3 py-1 bg-purple text-purple fs-xs lg:fs-sm fw-semibold rounded-pill mb-4">
                                        {service.category}
                                    </span>
                                    <h3 className="fs-lg fw-semibold mb-3">{service.title}</h3>
                                    <p className="text-body-secondary fs-6 lg:fs-base lh-base mb-6 flex-grow-1">
                                        {service.description}
                                    </p>
                                    <Link to="/contact">
                                        <BubbleButton variant="primary" className="w-100">Book Now</BubbleButton>
                                    </Link>
                                </div>
                            </div>
                            {/* <div className="img-container">
                                <img src={service.image} alt={service.category} className="w-100 h-100" loading="lazy" width="400" height="300" />
                            </div>
                            <div className="p-3 lg:p-4 flex-column flex-grow-1">
                                <h3 className="fs-5 fs-lg-lg fs-xl-xl fw-semibold mb-3">{service.title}</h3>
                                <p className="text-body-secondary fs-6 lg:fs-base lh-base mb-6 flex-grow-1">
                                    {service.description}
                                </p>
                                <Link to="/contact">
                                    <BubbleButton variant="primary" className="w-100">Book Now</BubbleButton>
                                </Link>
                            </div> */}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
