import { Form } from "rsuite";
import {
    RiUserLine,
} from "react-icons/ri";

const ServiceRequired = () => {
    return (
    //    <div className="mb-12 row md:col-8 lg:col-10 sm:col-12 mx-auto">
            <Form className="card p-6 lg:p-8 xl:p-10 space-y-6">
                <Form.Label className="form-label fw-bold">First Name</Form.Label>
                <Form.Group className="input-group">
                    {/* <span className="input-group-text bg-light">
                        <RiUserLine size={18} />
                    </span> */}
                    <Form.Control
                        type="text"
                        name="fname"
                        placeholder="First Name"
                        // {...register("fname")}
                    />
                </Form.Group>
            </Form>
        // </div>
    )
}

export default ServiceRequired;
