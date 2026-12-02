import { testimonials } from "../../utils/data";

const Testimonials = () => {
    return (
        <section className="section bg-white">
            <div className="container">
                {/* Header */}
                <div className="text-center mb-16 lg:mb-20 xl:mb-24">
                    <div className="section-badge">Testimonials</div>
                    <h2 className="section-title mb-6 lg:mb-8">What Our Customers Say</h2>
                    <p className="text-gray-600 text-base lg:text-lg xl:text-xl max-w-2xl mx-auto">
                        Trusted by thousands of satisfied customers across Ogun State.
                    </p>
                </div>

                {/* Testimonial Grid */}
                <div className="row g-4 mb-4">
                    {testimonials.map((testimonial) => (
                        <div key={testimonial.name} className="testimonial-card col-12 md:col-6 lg:col-3">
                            {/* Rating */}
                            <div className="d-flex gap-1 mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <svg key={i} className="text-purple" fill="currentColor" viewBox="0 0 20 20" style={{width: 18}}>
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>

                            {/* Content */}
                            <p className="fs-sm mb-6">
                                "{testimonial.content}"
                            </p>

                            {/* Author */}
                            <div>
                                <div className="font-semibold fs-sm lg:text-base">{testimonial.name}</div>
                                <div className="fs-xs fw-lighter">{testimonial.location}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Testimonials;
