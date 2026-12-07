import { useState } from 'react'
import { toast } from 'react-toastify';

import { unRegClientServiceBooking } from '../../utils/data';
import Represent from './section-components/represent';
import ClientProfile from './section-components/client-profile';
import CarProfile from './section-components/car-profile';
import ServiceRequired from './section-components/service-required';
import handleErrMsg from '../../utils/error-handler';

const UnregClient = () => {
    const [bookingSteps, setBookingSteps] = useState(unRegClientServiceBooking);

    const [step, setStep] = useState(1);

    const [networkRequest, setNetworkRequest] = useState(false);
    const [rep, setRep] = useState(-1);
    const [clientProfile, setClientProfile] = useState(null);
    const [carProfile, setCarProfile] = useState(null);

    const stepperClicked = (s) => {
        if(s.status === "Completed" || s.status === "In-progress"){
            setStep(s.id);
        }
    }

    const handlePrevClicked = () => {
        setStep(step - 1);
    }

    const handleRepresent = (who) => {
        // who values: 0: Invidual, 1: Organization
        setRep(who);
        updateStep();
    };

    const handleSaveClientProfile = (data) => {
        setClientProfile(data);
        
        updateStep();
    }

    const handleSaveCarProfile = (data) => {
        setCarProfile(data);

        updateStep();
    }

    const asyncCarSearch = async (inputValue, callback) => {
        /*  refs: https://stackoverflow.com/questions/65963103/how-can-i-setup-react-select-to-work-correctly-with-server-side-data-by-using  */
        try {
            // setNetworkRequest(true);
            // resetAbortController();
            // const response = await gameCourseSearch(controllerRef.current.signal, inputValue);
            // const results = response.data.map(course => ({label: course.name, value: course}));
            // setCourses(response.data);
            // setNetworkRequest(false);
            callback(results);
        } catch (error) {
            if (error.name === 'AbortError' || error.name === 'CanceledError') {
                // Request was intentionally aborted, handle silently
                return;
            }
            setNetworkRequest(false);
            toast.error(handleErrMsg(error).msg);
        }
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

        setBookingSteps(temp);
        setStep(next_step_id);
        // always scroll back to the top
        window.scrollTo(0, 0);
    }

    return (
        <div className='container' style={{minHeight: '60vh'}}>
            <div className="stepper-overflow m-10">
                <ol className="stepper stepper-horizontal">
                    {bookingSteps.map(bookingStep => (
                        <li onClick={() => stepperClicked(bookingStep)}
                            className={`stepper-item ${bookingStep.status === "Pending" ? "theme-danger active" : ""} ${bookingStep.status === "In-progress" ? "theme-accent active" : ""} ${bookingStep.status === "Completed" ? "theme-success active" : ""}`} key={bookingStep.id}>
                            <div className="pt-1 d-flex flex-column align-items-center gap-2">
                                <div className="fw-semibold">{bookingStep.title}</div>
                                <small className="fg-3"> {bookingStep.info} </small>
                                <div className="badge"> {bookingStep.status} </div>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>

            {step === 1 && <Represent next={handleRepresent} />}
            {step === 2 && <ClientProfile profile={clientProfile} saveProfile={handleSaveClientProfile} handlePrevClicked={handlePrevClicked} />}
            {step === 3 && <CarProfile 
                                profile={carProfile} 
                                saveCarProfile={handleSaveCarProfile} 
                                handlePrevClicked={handlePrevClicked} 
                                currentStep={step} 
                                asyncCarSearch={asyncCarSearch}
                            />
            }
            {step === 4 && <ServiceRequired handlePrevClicked={handlePrevClicked} />}
        </div>
    )
}

export default UnregClient;
