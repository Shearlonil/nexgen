import Images from "../assets/Images";

const serviceImages = [Images.workplace_1, Images.workplace_2, Images.workplace_3, Images.workplace_4, Images.heroImage5];

export const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
];

export const services = [
    {
        id: 1,
        category: "Wheels",
        title: "Tire & Alignment Services",
        description: "Precision wheel alignment and balancing services with premium tire brands.",
        image: Images.workplace_7,
    },
    {
        id: 2,
        category: "Engine",
        title: "Complete Engine Services",
        description: "From routine tune-ups to complete rebuilds, our certified technicians handle all engine repairs.",
        image: Images.workplace_3,
    },
    {
        id: 3,
        category: "Brakes",
        title: "Professional Brake Services",
        description: "Complete brake inspections, pad replacement, rotor resurfacing, and full brake system overhauls.",
        image: Images.workplace_2,
    },
    {
        id: 4,
        category: "Maintenance",
        title: "Oil & Lube Service",
        description: "Premium oil change service with complimentary multi-point inspection.",
        image: Images.workplace_6,
    },
    {
        id: 5,
        category: "CNG",
        title: "CNG System Services",
        description: "Specialized maintenance and repair for Compressed Natural Gas systems in vehicles.",
        image: Images.workplace_5,
    },
    {
        id: 6,
        category: "Diagnostics",
        title: "Computer Diagnostic Analysis",
        description: "State-of-the-art equipment reads your vehicle's computer systems to pinpoint issues with precision.",
        image: Images.car_diagnostic_tool,
    },
];

export const aboutStats = [
    { number: "15+", label: "Years" },
    { number: "8K+", label: "Vehicles" },
    { number: "98%", label: "Satisfaction" },
];

export const aboutValues = [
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
];

export const testimonials = [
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

export const whyChooseUs = [
    "Certified Master Technicians",
    "Dealer-Level Diagnostic Equipment",
    "Genuine OEM or Equivalent Parts",
    "24-Month / 24,000-Mile Warranty",
    "Transparent Pricing - No Surprises",
    "Same-Day Service Available",
]

export const team = [
    { name: "Oluwaseun Adebayo", role: "Founder & Lead Technician", image: Images.madam_ceo },
    { name: "Chidinma Okeke", role: "Service Manager", image: Images.heroImage2 },
    { name: "Yusuf Ibrahim", role: "Senior Mechanic", image: Images.heroImage3 },
    { name: "Toluwalase Adeyemi", role: "Electrical Specialist", image: Images.heroImage4 },
];

export const faqs = [
    {
        question: "Do you provide free estimates?",
        answer: "Yes! We provide complimentary estimates for all services. After our initial inspection, we'll provide a detailed written estimate explaining all necessary repairs, recommended services, and optional maintenance. We never perform additional work without your explicit approval.",
    },
    {
        question: "What types of vehicles do you service?",
        answer: "We service all makes and models including Toyota, Honda, Lexus, BMW, Mercedes-Benz, Audi, Hyundai, Kia, and more. Our technicians are trained to work on everything from economy cars to luxury vehicles, hybrids, and SUVs.",
    },
    {
        question: "What warranty do you offer on repairs?",
        answer: "We stand behind our work with a comprehensive 24-month / 24,000-mile warranty on parts and labor. Some services like oil changes come with our satisfaction guarantee. We also honor most manufacturer warranties.",
    },
    {
        question: "How far in advance should I book an appointment?",
        answer: "We recommend booking 1-2 weeks in advance for routine maintenance and 2-3 weeks for major repairs. However, we reserve same-day and next-day appointments for urgent issues. Call us and we'll do our best to accommodate you.",
    },
    {
        question: "What payment methods do you accept?",
        answer: "We accept bank transfer, POS/debit cards, cash, and online payments. We also offer flexible payment plans for major repairs through our partnership with Nigerian financial institutions.",
    },
];

export const unRegClientServiceBooking = [
    {
        id: 1,
        title: "What You Represent",
        info: "An Individual Or An Organization",
        status: "In-progress" //Pending, In-progress, Complete
    },
    {
        id: 2,
        title: "Client Profile Setup",
        info: "Provide your complete information",
        status: "Pending"
    },
    {
        id: 3,
        title: "Car Profile Setup",
        info: "Provide your vehicle information",
        status: "Pending"
    },
    {
        id: 4,
        title: "Service Required",
        info: "Select Required Service",
        status: "Pending"
    },
    {
        id: 5,
        title: "Review and confirm",
        info: "Check all details before proceeding",
        status: "Pending"
    },
    {
        id: 6,
        title: "Finish onboarding",
        info: "Get started with our services",
        status: "Pending"
    },
];

export const regClientServiceBooking = [
    {
        id: 1,
        title: "Car Profile Setup",
        info: "Provide your vehicle information",
        status: "In-progress"
    },
    {
        id: 2,
        title: "Service Required",
        info: "Select Required Service",
        status: "Pending"
    },
    {
        id: 3,
        title: "Review and confirm",
        info: "Check all details before proceeding",
        status: "Pending"
    },
];

export const carSearchTypeOptions = [
    {
		label: 'VIN',
		value: 'vin'
	},
	{
		label: 'Registration Number',
		value: 'reg_no'
	}
]
