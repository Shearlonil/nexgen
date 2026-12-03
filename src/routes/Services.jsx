import SEO from "../components/SEO";
import { Link } from "react-router-dom";
import BubbleButton from "../components/BubbleButton";
import { services } from "../utils/data";

const Services = () => {
    return (
        <section className="pt-12">
            <div className="container">
                <SEO
                    title="Auto Repair Services in Abeokuta | Diagnostics, Engine, Brakes & More"
                    description="Comprehensive auto repair services in Abeokuta including computer diagnostics, engine repair, brake services, oil changes, electrical systems & wheel alignment. 24-month warranty."
                    url="https://nexgenauto.ng/services"
                    breadcrumbs={[
                        { name: "Home", url: "https://nexgenauto.ng" },
                        { name: "Services", url: "https://nexgenauto.ng/services" }
                    ]}
                />
                <div className="max-w-3xl mb-4 lg:mb-5 mb-xl-6">
                    <div className="section-badge">What We Do</div>
                    <h1 className="section-title mb-3 lg:mb-4">Services</h1>
                    <p className="text-body-secondary fs-4 lg:fs-2 mb-3">
                        Comprehensive auto care with transparent pricing and quality work.
                    </p>
                    <p className="text-body-secondary fs-5 lg:fs-lg">
                        Our certified technicians use dealer-level diagnostic equipment and genuine OEM parts
                        to ensure your vehicle receives the best possible care.
                    </p>
                </div>

                <div className="row g-10 mb-12 mt-12">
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
                                    <Link to="/contact">
                                        <BubbleButton variant="primary" className="w-100">Book Now</BubbleButton>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="border-top border-light pt-3 lg:pt-4 xl:pt-5">
                    <div className="row g-4">
                        <div className="col-12 md:col-6">
                            <h2 className="fs-3 lg:fs-1 fs-xl-xl fs-xxl-3xl fw-semibold mb-3">Why Choose Us</h2>
                            <ul className="space-y-3">
                                {[
                                    "Certified Master Technicians",
                                    "Dealer-Level Diagnostic Equipment",
                                    "Genuine OEM or Equivalent Parts",
                                    "24-Month / 24,000-Mile Warranty",
                                    "Transparent Pricing - No Surprises",
                                    "Same-Day Service Available",
                                ].map((item) => (
                                    <li key={item} className="li-marker">
                                        {/* <div className="bg-purple-600 rounded-circle mt-1" /> */}
                                        <span className="text-body-secondary fs-6 lg:fs-base">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="col-12 md:col-6">
                            <h2 className="fs-3 lg:fs-1 fs-xl-xl fs-xxl-3xl fw-semibold mb-3">Our Promise</h2>
                            <p className="text-body-secondary fs-6 lg:fs-base mb-3 lh-base">
                                We stand behind every repair with our comprehensive warranty and satisfaction guarantee.
                                If you're not completely satisfied with our work, we'll make it right - no questions asked.
                            </p>
                            <p className="text-body-secondary fs-6 lg:fs-base lh-base">
                                Our commitment to transparency means you'll always know what needs to be done, why it's
                                necessary, and how much it will cost before we begin any work.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-3 mt-lg-4 mt-xl-5 text-center">
                    <p className="text-body-secondary fs-5 lg:fs-lg mb-3">Need something else?</p>
                    <Link to="/contact">
                        <BubbleButton variant="primary">Contact Us</BubbleButton>
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default Services;