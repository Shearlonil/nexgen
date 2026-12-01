import SEO from '../components/SEO';
import About from '../page-sections/Home/About';
import Hero from '../page-sections/Home/Hero';
import Services from '../page-sections/Home/Services';
import Testimonials from '../page-sections/Home/Testimonials';

const Home = () => {
    return (
        <>
            <SEO
                title="Premium Auto Care & Service in Abeokuta"
                description="Expert auto repair, diagnostics & maintenance in Abeokuta, Ogun State. Certified technicians, dealer-level equipment, transparent pricing & 24-month warranty. Call 08125501550."
                url="https://nexgenauto.ng"
                breadcrumbs={[{ name: "Home", url: "https://nexgenauto.ng" }]}
            />
            <Hero />
            <Services />
            <About />
            <Testimonials />
            {/* 
            <Team />
            <FAQ />
            <CTA /> */}
        </>
    )
}

export default Home;
