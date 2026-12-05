import { useState } from "react";
import { Link } from "react-router-dom";

import SEO from "../components/SEO";
import BubbleButton from "../components/BubbleButton";
const Contact = () => {
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        customerName: "",
        address: "",
        phone: "",
        birthday: "",
        vehicleMake: "",
        vehicleModel: "",
        vehicleYear: "",
        vehicleColour: "",
        registrationNumber: "",
        vehicleFault: "",
        message: "",
    });

    const handleChange = (e) => {
        // Handle both event objects (from native inputs) and {name, value} objects (from custom components)
        let name, value;
        if (e && e.target) {
          // Native input event
          name = e.target.name;
          value = e.target.value;
        } else {
          // Custom component object
          name = e.name;
          value = e.value;
        }
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Appointment Request:", formData);
        setSubmitted(true);
    };

    const currentYear = new Date().getFullYear();
    const yearOptions = Array.from({ length: 30 }, (_, i) => ({
        value: String(currentYear - i),
        label: String(currentYear - i),
    }));

    const colourOptions = [
        { value: "white", label: "White" },
        { value: "black", label: "Black" },
        { value: "silver", label: "Silver" },
        { value: "gray", label: "Gray" },
        { value: "red", label: "Red" },
        { value: "blue", label: "Blue" },
        { value: "green", label: "Green" },
        { value: "yellow", label: "Yellow" },
        { value: "orange", label: "Orange" },
        { value: "brown", label: "Brown" },
        { value: "beige", label: "Beige" },
        { value: "gold", label: "Gold" },
        { value: "other", label: "Other" },
    ];

    return (
        <section className="mt-10">
            <div className="container">
                <SEO
                    title="Contact Nexgen | Book Auto Service in Abeokuta"
                    description="Contact Nexgen Automotive in Abeokuta for expert auto repair & maintenance. Call 08125501550 or book an appointment online. Located in Olorunsogo, Abeokuta, Ogun State."
                    url="https://nexgenauto.ng/contact"
                    breadcrumbs={[
                        { name: "Home", url: "https://nexgenauto.ng" },
                        { name: "Contact", url: "https://nexgenauto.ng/contact" }
                    ]}
                />
                {/* Header */}
                <div className="max-w-3xl mx-auto text-center mb-10 lg:mb-12 xl:mb-12">
                    <div className="section-badge">Contact</div>
                    <h1 className="section-title mb-6 lg:mb-8">Get In Touch</h1>
                    <p className="text-gray-600 text-base lg:text-lg xl:text-xl leading-relaxed">
                        Ready to experience the Nexgen difference? Schedule your service today.
                    </p>
                </div>

                {/* Full Width Map */}
                <div className="mb-10 lg:mb-12">
                    <div className="w-100 rounded overflow-hidden shadow-lg" style={{ height: "500px" }}>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1123.8274396327226!2d3.3644714490052547!3d7.153071085126217!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103a4b13a6f11c9f%3A0x140be26bfc47d28d!2sNexgen%20Automotive%20Repair%20(%20nexgen%20Autocare%20Centre)!5e0!3m2!1sen!2sie!4v1772689546102!5m2!1sen!2sie"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Nexgen Location"
                        />
                    </div>
                </div>

                {/* Contact Info Cards */}
                <div className="row g-10 mb-12 text-center">
                    <div className="md:col-6 lg:col-3 col-12">
                        <div className="d-flex flex-column custom-card p-6 bg-white fg-black w-100 h-100">
                            <div className="card-icon mb-4">
                                <svg className="w-50 h-50 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <h3 className="font-semibold mb-2 text-base lg:text-lg">Address</h3>
                            <p className="text-gray-600 text-sm lg:text-base">Olorunsogo, Abeokuta 111101, Ogun State, Nigeria</p>
                        </div>
                    </div>

                    <div className="md:col-6 lg:col-3 col-12">
                        <div className="d-flex flex-column custom-card p-6 bg-white fg-black w-100 h-100">
                            <div className="card-icon mb-4">
                                <svg className="w-50 h-50 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                            </div>
                            <h3 className="font-semibold mb-2 text-base lg:text-lg">Phone</h3>
                            <a href="tel:08125501550" className="text-purple-600 text-sm lg:text-base font-medium hover:underline">
                                08125501550
                            </a>
                        </div>
                    </div>

                    <div className="md:col-6 lg:col-3 col-12">
                        <div className="d-flex flex-column custom-card p-6 bg-white fg-black w-100 h-100">
                            <div className="card-icon mb-4">
                                <svg className="w-50 h-50 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h3 className="font-semibold mb-2 text-base lg:text-lg">Email</h3>
                            <a href="mailto:service@nexgenauto.ng" className="text-purple-600 text-sm lg:text-base font-medium hover:underline">
                                service@nexgenauto.ng
                            </a>
                        </div>
                    </div>

                    <div className="md:col-6 lg:col-3 col-12">
                        <div className="d-flex flex-column custom-card p-6 bg-white fg-black w-100 h-100">
                            <div className="card-icon mb-4">
                                <svg className="w-50 h-50 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="font-semibold mb-2 text-base lg:text-lg">Hours</h3>
                            <p className="text-gray-600 text-sm lg:text-base">Mon - Fri: 7:30 AM - 6:00 PM</p>
                            <p className="text-gray-600 text-sm lg:text-base">Saturday: 8:00 AM - 4:00 PM</p>
                            <p className="text-gray-600 text-sm lg:text-base">Sunday: Closed</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contact;
