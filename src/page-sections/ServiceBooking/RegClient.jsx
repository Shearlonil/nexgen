import { useState } from "react";

import { regClientServiceBooking } from "../../utils/data";
import ServiceRequired from "./section-components/service-required";
import CarProfile from "./section-components/car-profile";

const RegClient = () => {
    const [bookingSteps, setBookingSteps] = useState(regClientServiceBooking);

    const [step, setStep] = useState(1);

    const [rep, setRep] = useState(-1);
    const [carProfile, setCarProfile] = useState(null);

    const stepperClicked = (s) => {
        if(s.status === "Completed" || s.status === "In-progress"){
            setStep(s.id);
        }
    }

    const handlePrevClicked = () => {
        setStep(step - 1);
    }

    const handleSaveCarProfile = (data) => {
        setCarProfile(data);

        updateStep();
    };

    const updateStep = () => {
        const temp = [...bookingSteps];
        const s = temp.find(val => val.id === step);
        s.status = "Completed";

        const next_step_id = step + 1;
        const nextStep = temp.find(val => val.id === next_step_id);
        if(nextStep.status === "Pending"){
            nextStep.status = "In-progress";
        }

        setStep(next_step_id);
        setBookingSteps(temp);
        // always scroll back to the top
        window.scrollTo(0, 0);
    }

    return (
        <div className='container' style={{minHeight: '60vh'}}>
            <div className="stepper-overflow m-10">
                <ol className="stepper stepper-horizontal">
                    {bookingSteps.map(bookingStep => (
                        <li onClick={() => stepperClicked(bookingStep)}
                            className={`stepper-item ${bookingStep.status === "Pending" ? "theme-danger active" : ""} ${bookingStep.status === "In-progress" ? "theme-accent active" : ""} ${bookingStep.status === "Completed" ? "theme-success active" : ""}`} key={bookingStep.title}>
                            <div className="pt-1 d-flex flex-column align-items-center gap-2">
                                <div className="fw-semibold">{bookingStep.title}</div>
                                <small className="fg-3"> {bookingStep.info} </small>
                                <div className="badge"> {bookingStep.status} </div>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>

            {step === 1 && <CarProfile profile={carProfile} saveCarProfile={handleSaveCarProfile} handlePrevClicked={handlePrevClicked} currentStep={step} />}
            {step === 2 && <ServiceRequired handlePrevClicked={handlePrevClicked} />}
        </div>
    )
}

export default RegClient;
