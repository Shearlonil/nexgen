import { Link } from "react-router-dom";
import BubbleButton from "../../components/BubbleButton";
import Images from "../../assets/Images";
import CustomCarousel from "../../components/CustomCarousel";

const heroImages = [Images.heroImage1, Images.heroImage2, Images.heroImage3, Images.heroImage4, Images.heroImage5];

const Hero = () => {
    return (
        <section className="mt-12 d-flex align-items-center">{/* min-dvh-75 */}
            <div className="container">
                <div className="row d-flex align-items-center">
                    {/* Content */}
                    <div className="sm:col-12 lg:col-6 order-2 lg:order-1 mt-6">
                        <div className="section-badge">Welcome to Nexgen</div>

                        <h1 className="section-title mb-4 lg:mb-6">
                            Premium Auto
                            <br />
                            <span className="text-purple-600">Care & Services</span>
                        </h1>

                        <p className="mb-6 lg:mb-8">
                            Expert diagnostics, transparent pricing, and quality repairs.
                            Serving Ogun State with professionalism and care since 2009.
                        </p>

                        <div className="d-flex flex-wrap gap-3 lg:gap-4 xl:gap-6 mb-8 lg:mb-12">
                            <Link to="/service-booking">
                                <BubbleButton variant="primary">Book Service</BubbleButton>
                            </Link>
                            <Link to="/services">
                                <BubbleButton variant="secondary">Our Services</BubbleButton>
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-6 lg:gap-8 xl:gap-12 pt-6 lg:pt-8 border-t border-gray-200">
                            <div className="stat-item">
                                <div className="stat-number text-3xl lg:text-4xl xl:text-5xl">15+</div>
                                <div className="stat-label">Years</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-number text-3xl lg:text-4xl xl:text-5xl">8K+</div>
                                <div className="stat-label">Vehicles</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-number text-3xl lg:text-4xl xl:text-5xl">98%</div>
                                <div className="stat-label">Satisfaction</div>
                            </div>
                        </div>
                    </div>

                    {/* Image Slideshow */}
                    <div className="order-1 lg:order-2 d-flex align-items-center sm:col-12 lg:col-6">
                        <div className="img-container">
                            <CustomCarousel images={heroImages} alt="Nexgen auto service" withControls={false} withIndicators={true} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero;
