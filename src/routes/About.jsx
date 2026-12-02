import { Link } from "react-router-dom";

import SEO from "../components/SEO";
import BubbleButton from "../components/BubbleButton";

import Images from "../assets/Images";

const About = () => {
    return (
        <section className="section pt-36">
            <div className="container">
                <SEO
                    title="About Nexgen | 15+ Years Auto Repair Excellence in Abeokuta"
                    description="Founded in 2009, Nexgen has grown from a small family garage to a state-of-the-art auto repair facility in Abeokuta. Certified technicians, dealer-level equipment & trusted service."
                    url="https://nexgenauto.ng/about"
                    breadcrumbs={[
                        { name: "Home", url: "https://nexgenauto.ng" },
                        { name: "About Us", url: "https://nexgenauto.ng/about" }
                    ]}
                />
                {/* Hero Section */}
                <div className="row d-flex justify-content-center align-items-center lg:mb-12 md:mb-10 mb-8">
                    {/* Image */}
                    <div className="md:col-12 lg:col-6 sm:col-12 mb-6 md:mb-0">
                        <div className="p-5">
                            <div className="flex justify-center">
                                <div className="img-container">
                                    <img src={Images.workplace_1} alt="Nexgen workshop" className="" />
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Content */}
                    <div className="md:col-12 lg:col-6 sm:col-12">
                        <div className="section-badge">About Us</div>
                        <h1 className="section-title mb-6 lg:mb-8">
                            Where Technology Meets
                            <br />
                            <span className="text-purple-600">Craftsmanship</span>
                        </h1>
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

                {/* Values Section */}
                <div className="border-t border-gray-200 pt-20 lg:pt-24 xl:pt-28 mb-20 lg:mb-24 xl:mb-28">
                    <div className="text-center mb-16 lg:mb-20 xl:mb-24">
                        <div className="section-badge">Our Values</div>
                        <h2 className="section-title mb-6 lg:mb-8">What Drives Us</h2>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-center mb-10 lg:mb-12">
                        <div className="md:col-12 lg:col-6 sm:col-12 mb-6 md:mb-0">
                            <div className="p-5">
                                <div className="flex justify-center w-100">
                                    <div className="img-container">
                                        <img src={Images.values} alt="Nexgen values" className="w-100 aspect-video object-cover" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="grid md:grid-cols-2 gap-8">
                            {[
                                {
                                    title: "Excellence",
                                    description: "We deliver the highest quality workmanship on every vehicle, using premium parts and proven techniques.",
                                },
                                {
                                    title: "Promptness",
                                    description: "We respect your time with quick turnaround, on-time service, and minimal wait periods.",
                                },
                                {
                                    title: "Integrity",
                                    description: "Honest diagnostics, transparent pricing, and only necessary repairs - we never upsell unnecessarily.",
                                },
                                {
                                    title: "Reliability",
                                    description: "Consistent, dependable service you can count on. Your vehicle is in trustworthy hands with us.",
                                },
                            ].map((value) => (
                                <div key={value.title} className="card p-6 lg:p-8 bg-white fg-black">
                                    <h3 className="text-base lg:text-lg xl:text-xl font-semibold mb-3">{value.title}</h3>
                                    <p className="text-gray-600 text-sm lg:text-base leading-relaxed">{value.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* CEO Section */}
                <div className="border-t border-gray-200 pt-20 lg:pt-24 xl:pt-28">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 xl:gap-24 items-center">
                        {/* CEO Image - Large on Left */}
                        <div>
                            <div className="img-container">
                                <img src={Images.engineer} alt="Oluwaseun Adebayo - CEO Nexgen" className="w-full h-[500px] md:h-[600px] lg:h-[500px] xl:h-[600px] object-cover" />
                            </div>
                        </div>

                        {/* CEO Content - Right */}
                        <div>
                            <div className="section-badge">Leadership</div>
                            <h2 className="section-title mb-6 lg:mb-8">Meet the CEO of Nexgen</h2>

                            <h3 className="text-xl lg:text-2xl xl:text-3xl font-bold text-purple-600 mb-4">Oluwaseun Adebayo</h3>
                            <p className="text-gray-600 text-base lg:text-lg xl:text-xl mb-4 lg:mb-6 leading-relaxed">
                                With over 20 years of experience in automotive engineering, Oluwaseun founded
                                Nexgen in 2009 with a simple mission: to provide Nigerians with honest, expert
                                auto repair service they can trust.
                            </p>
                            <p className="text-gray-600 text-base lg:text-lg xl:text-xl mb-6 lg:mb-8 leading-relaxed">
                                What started as a small family garage has grown into one of Abeokuta's most
                                trusted auto care centres, serving thousands of satisfied customers across
                                Ogun State.
                            </p>

                            {/* Quote */}
                            <div className="border-l-4 border-purple-600 pl-6 py-4">
                                <p className="text-gray-700 italic text-base lg:text-lg xl:text-xl">
                                    "Every vehicle that leaves our shop is a reflection of our commitment to excellence.
                                    We don't just fix cars – we build trust with every customer."
                                </p>
                                <p className="text-gray-900 font-semibold mt-4 text-sm lg:text-base">— Oluwaseun Adebayo</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="mt-20 lg:mt-24 xl:mt-28 text-center">
                    <h2 className="text-2xl lg:text-3xl xl:text-4xl font-semibold mb-6">Ready to Experience the Difference?</h2>
                    <p className="text-gray-600 text-base lg:text-lg mb-8 max-w-xl mx-auto">
                        Schedule your service today and see why thousands trust us with their vehicles.
                    </p>
                    <Link to="/contact">
                        <BubbleButton variant="primary">Book Appointment</BubbleButton>
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default About;