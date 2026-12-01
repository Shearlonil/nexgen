const testimonials = [
    {
        name: "Chukwuma Okafor",
        location: "Abeokuta, Ogun State",
        content: "Best auto repair shop in Ogun State! They fixed my BMW when three other mechanics couldn't. Transparent pricing and honest service.",
        rating: 5,
    },
    {
        name: "Funmilayo Adeyemi",
        location: "Ijebu Ode, Ogun State",
        content: "Finally found a mechanic I can trust. They explain everything clearly and don't try to upsell unnecessary services.",
        rating: 5,
    },
    {
        name: "Ibrahim Musa",
        location: "Sagamu, Ogun State",
        content: "Professional service from start to finish. The team diagnosed my engine issue quickly and had it fixed within 2 days.",
        rating: 5,
    },
    {
        name: "Blessing Okonkwo",
        location: "Ota, Ogun State",
        content: "I've been bringing my cars here for 3 years. They're always honest about what needs immediate attention vs what can wait.",
        rating: 5,
    },
];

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
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 xl:gap-10">
                    {testimonials.map((testimonial) => (
                        <div key={testimonial.name} className="testimonial-card">
                            {/* Rating */}
                            <div className="flex gap-1 mb-4">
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
