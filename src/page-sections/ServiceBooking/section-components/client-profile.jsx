import { Form } from "rsuite";
import {
    RiUserLine,
    RiMailLine,
    RiBuildingLine,
    RiGolfBallLine,
    RiEyeLine,
    RiLockLine,
    RiEyeOffLine,
} from "react-icons/ri";
import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';

const ClientProfile = () => {

	const {
		register,
		handleSubmit,
		control,
		formState: { errors },
	} = useForm({
		// resolver: yupResolver(schema),
		defaultValues: {
			fname: "",
            lname: "",
            email: "",
            phone: "",
		},
	});

    return (
        <div className="mb-12 row md:col-8 lg:col-10 sm:col-12 mx-auto">
            <Form className="card p-6 lg:p-8 xl:p-10 space-y-6">
                {/* Customer Information */}
                <div>
                    <h3 className="text-lg lg:text-xl font-semibold mb-4 pb-2">Customer Information</h3>
                    <hr />
                    <div className="row g-3 mb-3">
                        <div className="lg:col-6 sm:col-12">
                            <Form.Label className="form-label fw-bold">First Name</Form.Label>
                            <Form.Group className="input-group">
                                <span className="input-group-text bg-light">
                                    <RiUserLine size={18} />
                                </span>
                                <Form.Control
                                    type="text"
                                    name="fname"
                                    placeholder="First Name"
                                    {...register("fname")}
                                />
                            </Form.Group>
                            {/* <ErrorMessage source={errors.fname} /> */}
                        </div>
                        <div className="lg:col-6 sm:col-12">
                            <label className="form-label fw-bold">Last Name</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light">
                                    <RiUserLine size={18} />
                                </span>
                                <Form.Control
                                    type="text"
                                    name="lname"
                                    placeholder="Last Name"
                                    {...register("lname")}
                                />
                            </div>
                            {/* <ErrorMessage source={errors.lname} /> */}
                        </div>
                    </div>
                    <div className="row g-3 mb-3">
                        <div className="lg:col-6 sm:col-12">
                            <Form.Label className="form-label fw-bold">Email</Form.Label>
                            <Form.Group className="input-group">
                                <span className="input-group-text bg-light">
                                    <RiMailLine size={18} />
                                </span>
                                <Form.Control
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    {...register("email")}
                                />
                            </Form.Group>
                            {/* <ErrorMessage source={errors.email} /> */}
                        </div>
                        <div className="lg:col-6 sm:col-12">
                            <label className="form-label fw-bold">Phone No.</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light">
                                    <RiUserLine size={18} />
                                </span>
                                <Form.Control
                                    type="number"
                                    name="phone"
                                    placeholder="Phone No."
                                    {...register("phone")}
                                />
                            </div>
                            {/* <ErrorMessage source={errors.phone} /> */}
                        </div>
                    </div>
                </div>
            </Form>
        </div>
    )
}

export default ClientProfile;
