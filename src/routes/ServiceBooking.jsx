import { Link } from "react-router-dom";

import { useAuthUser } from "../app-context/user-context";
import RegClient from "../page-sections/ServiceBooking/RegClient";
import UnregClient from "../page-sections/ServiceBooking/UnregClient";

const ServiceBooking = () => {
    const { authUser } = useAuthUser();
    const user = authUser();

    return (
        <div>
            {/* Page Header */}
            <section className="page-header">
                <div className="container">
                    <h1>Nexgen Autocare Center</h1>
                    <span className="text-muted-custom mb-3 h4">
                        Premium <span className="text-purple-600">Auto Care</span> & Services
                    </span>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb">
                            <li className="breadcrumb-item">
                                <Link className='breadcrumb-link' to="/">Home</Link>
                            </li>
                            <li className="breadcrumb-divider"></li>
                            <li className="breadcrumb-item active">
                                <Link className='breadcrumb-link active' to="">Service Booking</Link>
                            </li>
                        </ol>
                    </nav>
                </div>
            </section>

            {user && <RegClient />}
            {!user && <UnregClient />}
        </div>
    )
}

export default ServiceBooking;
