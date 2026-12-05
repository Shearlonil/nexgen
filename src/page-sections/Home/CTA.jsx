import { Link } from "react-router-dom";
import BubbleButton from "../../components/BubbleButton";

export default function CTA() {
    return (
        <section className="p-6 md:p-6 lg:p-6 xl:p-6 bg-purple-600">
            <div className="container text-center my-12">
                <h2 className="fs-3xl md:fs-xl lg:fs-2xl xl:fs-6xl fw-bold fs-white mb-6 lg:mb-8 fg-white">
                    Ready to Experience the Difference?
                </h2>
                <p className="text-base fs-md mb-10 lg:mb-12 mx-auto fg-white">
                    Schedule your service today and see why thousands trust us with their vehicles.
                </p>
                <Link to="/service-booking">
                    <BubbleButton variant="primary-inverted" className="fw-bolder">
                        Book Appointment
                    </BubbleButton>
                </Link>
            </div>
        </section>
    );
}
