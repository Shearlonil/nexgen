import SEO from "../components/SEO";
import { useState } from "react";
import BubbleButton from "../components/BubbleButton";
import Input from "../components/Input";
import Textarea from "../components/Textarea";
import CustomSelect from "../components/CustomSelect";
import DatePicker from "../components/DatePicker";

export default function ContactPage() {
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
    <section className="section pt-36">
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
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16 xl:mb-20">
          <div className="section-badge">Contact</div>
          <h1 className="section-title mb-6 lg:mb-8">Get In Touch</h1>
          <p className="text-gray-600 text-base lg:text-lg xl:text-xl leading-relaxed">
            Ready to experience the Nexgen difference? Schedule your service today.
          </p>
        </div>

        {/* Form Section */}
        <div className="max-w-4xl mx-auto mb-12 lg:mb-16 xl:mb-20">
          {submitted ? (
            <div className="card p-6 lg:p-8 xl:p-10 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl lg:text-2xl font-semibold mb-2">Request Submitted Successfully!</h3>
              <p className="text-gray-600 text-sm lg:text-base mb-4">
                Thank you for booking with us. We'll contact you within 2 hours to confirm your appointment.
              </p>
              <p className="text-gray-500 text-xs lg:text-sm">
                Need urgent service? Call us at{" "}
                <a href="tel:08125501550" className="text-purple-600 font-medium hover:underline">
                  08125501550
                </a>
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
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
                }}
                className="mt-6 text-purple-600 font-medium hover:text-purple-700 transition-colors text-sm lg:text-base"
              >
                Book Another Appointment
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="card p-6 lg:p-8 xl:p-10 space-y-6">
              {/* Customer Information */}
              <div>
                <h3 className="text-lg lg:text-xl font-semibold mb-4 pb-2 border-b border-gray-200">Customer Information</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <Input
                    label="Customer Name"
                    type="text"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                  />
                  <Input
                    label="Phone Number"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="08125501550"
                    required
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-6 mt-6">
                  <Input
                    label="Address"
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="123 Street Name, City, State"
                  />
                  <DatePicker
                    label="Birthday"
                    name="birthday"
                    value={formData.birthday}
                    onChange={handleChange}
                    placeholder="Select your birthday"
                  />
                </div>
              </div>

              {/* Vehicle Information */}
              <div>
                <h3 className="text-lg lg:text-xl font-semibold mb-4 pb-2 border-b border-gray-200">Vehicle Information</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <Input
                    label="Vehicle Make"
                    type="text"
                    name="vehicleMake"
                    value={formData.vehicleMake}
                    onChange={handleChange}
                    placeholder="e.g., Toyota"
                    required
                  />
                  <Input
                    label="Vehicle Model"
                    type="text"
                    name="vehicleModel"
                    value={formData.vehicleModel}
                    onChange={handleChange}
                    placeholder="e.g., Camry"
                    required
                  />
                </div>
                <div className="grid md:grid-cols-3 gap-6 mt-6">
                  <CustomSelect
                    label="Vehicle Year"
                    options={yearOptions}
                    value={formData.vehicleYear}
                    onChange={(value) => handleChange({ name: "vehicleYear", value })}
                    placeholder="Select year"
                    required
                  />
                  <CustomSelect
                    label="Vehicle Colour"
                    options={colourOptions}
                    value={formData.vehicleColour}
                    onChange={(value) => handleChange({ name: "vehicleColour", value })}
                    placeholder="Select colour"
                  />
                  <Input
                    label="Registration Number"
                    type="text"
                    name="registrationNumber"
                    value={formData.registrationNumber}
                    onChange={handleChange}
                    placeholder="e.g., ABC-123-XY"
                    required
                  />
                </div>
              </div>

              {/* Service Details */}
              <div>
                <h3 className="text-lg lg:text-xl font-semibold mb-4 pb-2 border-b border-gray-200">Service Details</h3>
                <Textarea
                  label="Vehicle Fault/Complaint"
                  name="vehicleFault"
                  value={formData.vehicleFault}
                  onChange={handleChange}
                  placeholder="Describe the issue you're experiencing with your vehicle..."
                  required
                  rows={4}
                />
                <div className="mt-6">
                  <Textarea
                    label="Message (Optional)"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Any additional information or preferred appointment time..."
                    rows={3}
                  />
                </div>
              </div>

              <div className="bg-purple-50 border border-purple-100 rounded-lg p-4">
                <p className="text-sm text-purple-700">
                  <span className="font-semibold">Note:</span> By submitting this form, you're requesting an appointment.
                  Our team will call you within 2 hours to confirm the date and time.
                </p>
              </div>

              <BubbleButton type="submit" variant="primary" className="w-full">
                Request Appointment
              </BubbleButton>
            </form>
          )}
        </div>

        {/* Full Width Map */}
        <div className="mb-12 lg:mb-16 xl:mb-20">
          <div className="w-full h-100 md:h-125 rounded-xl overflow-hidden border border-gray-200">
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
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div className="card p-6">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2 text-base lg:text-lg">Address</h3>
            <p className="text-gray-600 text-sm lg:text-base">Olorunsogo, Abeokuta 111101, Ogun State, Nigeria</p>
          </div>

          <div className="card p-6">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2 text-base lg:text-lg">Phone</h3>
            <a href="tel:08125501550" className="text-purple-600 text-sm lg:text-base font-medium hover:underline">
              08125501550
            </a>
          </div>

          <div className="card p-6">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2 text-base lg:text-lg">Email</h3>
            <a href="mailto:service@nexgenauto.ng" className="text-purple-600 text-sm lg:text-base font-medium hover:underline">
              service@nexgenauto.ng
            </a>
          </div>

          <div className="card p-6">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
    </section>
  );
}
