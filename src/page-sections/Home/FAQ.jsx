import { useState } from "react";
import { faqs } from "../../utils/data";

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="section bg-white">
            <div className="container">
                {/* Header */}
                <div className="text-center mb-16 lg:mb-20 xl:mb-24">
                    <div className="section-badge">FAQ</div>
                    <h2 className="section-title mb-6 lg:mb-8">Common Questions</h2>
                    <p className="text-gray-600 text-base lg:text-lg xl:text-xl max-w-2xl mx-auto">
                        Everything you need to know about our services and policies.
                    </p>
                </div>

                {/* FAQ Items */}
                <div className="row d-flex justify-content-center">
                    <div className="col-12 md:col-8">
                        <div className="accordion accordion-flush" data-bs-theme="light">
                            {faqs.map((faq, index) => (
                                <details key={index} className="accordion-item" name="accordionExample">
                                    <summary className="accordion-header">
                                        {faq.question}
                                        <svg className="accordion-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="m2 5 6 6 6-6"/></svg>
                                    </summary>
                                    <div className="accordion-body faq-answer">
                                        {faq.answer}
                                    </div>
                                </details>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
