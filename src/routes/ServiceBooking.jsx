import { Link } from "react-router-dom";
import { Steps, useMediaQuery } from "rsuite";

const ServiceBooking = () => {

    // Returns true when screen width is 768px or smaller
    const [isMobile] = useMediaQuery('(max-width: 768px)');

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

            <div className="stepper-overflow m-10">
                <ol className="stepper stepper-horizontal">
                    <li className="stepper-item theme-success active">
                        <div className="pt-1 d-flex flex-column align-items-center gap-2">
                            <div className="fw-semibold">What you represent</div>
                            <small className="fg-3">An Individual Or An Organization</small>
                            <div className="badge">In-progress</div>
                        </div>
                    </li>
                    <li className="stepper-item active">
                        <div className="pt-1 d-flex flex-column align-items-center">
                            <div className="fw-semibold">Complete profile setup</div>
                            <small className="fg-3">Provide your complete information</small>
                        </div>
                    </li>
                    <li className="stepper-item">
                        <div className="pt-1 d-flex flex-column align-items-center">
                            <div className="fw-semibold">Add payment method</div>
                            <small className="fg-3">Secure your payment details</small>
                        </div>
                    </li>
                    <li className="stepper-item">
                        <div className="pt-1 d-flex flex-column align-items-center">
                            <div className="fw-semibold">Review and confirm</div>
                            <small className="fg-3">Check all details before proceeding</small>
                        </div>
                    </li>
                    <li className="stepper-item">
                        <div className="pt-1 d-flex flex-column align-items-center">
                            <div className="fw-semibold">Finish onboarding</div>
                            <small className="fg-3">Get started with our services</small>
                        </div>
                    </li>
                </ol>
            </div>

            <Steps current={1} vertical={isMobile} small={isMobile}>
                <Steps.Item title="Who you are" description="June 28, 10:00 AM - Order #12345" />
                <Steps.Item title="Processing" description="June 28, 10:05 AM - Payment confirmed" />
                <Steps.Item title="Shipped" description="June 29, 2:30 PM - Shipped via Express Delivery" />
                <Steps.Item title="Delivered" description="Estimated delivery: July 1 - July 3" />
            </Steps>
        </div>
    )
}

export default ServiceBooking;
