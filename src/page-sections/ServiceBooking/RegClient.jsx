import { useState } from "react";

import { regClientServiceBooking } from "../../utils/data";
import Represent from "./section-components/represent";
import ServiceRequired from "./section-components/service-required";

const RegClient = () => {
    const [bookingSteps, setBookingSteps] = useState(regClientServiceBooking);

    const [step, setStep] = useState(1);

    const handleRepresent = (who) => {
        // who values: 0: Invidual, 1: Organization
        const temp = [...bookingSteps];
        const rep = temp[0];
        rep.status = "Completed";
        temp[0] = rep;

        const nextStep = temp[1];
        nextStep.status = "In-progress";
        temp[1] = nextStep;

        setBookingSteps(temp);
        setStep(2);
    };

    return (
        <div className='container' style={{minHeight: '60vh'}}>
            <div className="stepper-overflow m-10">
                <ol className="stepper stepper-horizontal">
                    {bookingSteps.map(steps => (
                        <li className={`stepper-item ${steps.status === "Pending" ? "theme-danger active" : ""} ${steps.status === "In-progress" ? "theme-accent active" : ""} ${steps.status === "Completed" ? "theme-success active" : ""}`} key={steps.title}>
                            <div className="pt-1 d-flex flex-column align-items-center gap-2">
                                <div className="fw-semibold">{steps.title}</div>
                                <small className="fg-3"> {steps.info} </small>
                                <div className="badge"> {steps.status} </div>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>

            {step === 1 && <Represent next={handleRepresent} />}
            {step === 2 && <ServiceRequired next={handleRepresent} />}
        </div>
    )
}

export default RegClient;
