import { useEffect, useState } from "react";
import { Form, Input, PasswordInput, PasswordStrengthMeter, Button } from "rsuite";
import {
    RiUserLine,
    RiMailLine,
    RiLockLine,
} from "react-icons/ri";
import { MdLocalPhone } from "react-icons/md";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';

import ErrorMessage from "../../../components/ErrorMessage";
import { getStrengthLevel, strengthLabels } from "../../../utils/helpers";
import { schema } from "../../../utils/yup-schema-validator/client-schema";

const ClientProfile = ({ profile, saveProfile, handlePrevClicked }) => {
    const [password, setPassword] = useState('');
    const level = getStrengthLevel(password);

	const {
		handleSubmit,
		control,
        setValue,
		formState: { errors },
	} = useForm({
		resolver: yupResolver(schema),
		defaultValues: {
			fname: "",
            lname: "",
            email: "",
            phone_no: "",
            pw: "",
            confirm_pw: ""
		},
	});
        
    useEffect(() => {
        if(profile){
            setValue('fname', profile.fname);
            setValue('lname', profile.lname);
            setValue('email', profile.email);
            setValue('phone_no', profile.phone_no);
            setValue('confirm_pw', profile.confirm_pw);
            setValue('pw', profile.pw);
            setPassword(profile.pw);
        }
    }, []);

    const saveCustomerInfo = (data) => {
        saveProfile(data);
    }

    return (
        <div className="mb-12 row md:col-8 lg:col-10 sm:col-12 mx-auto color-scheme-light">
            <Form className="card p-6 lg:p-8 xl:p-10 space-y-6">
                {/* Customer Information */}
                <div>
                    <h3 className="text-lg lg:text-xl font-semibold mb-4 pb-2">Customer Information</h3>
                    <hr />
                    <div className="row g-6 mb-3 mb-7">
                        <div className="lg:col-6 sm:col-12">
                            <Form.Label className="form-label fw-bold">First Name</Form.Label>
                            <Form.Group className="input-group">
                                <span className="input-group-text bg-light">
                                    <RiUserLine size={18} />
                                </span>
                                <Controller
                                    name="fname"
                                    control={control}
                                    render={({ field }) => (
                                        <Input
                                            id={field.name}
                                            size="lg"
                                            value={field.value}
                                            onChange={value => field.onChange(value)}
                                            placeholder="First Name"
                                        />
                                    )}
                                />
                            </Form.Group>
                            <ErrorMessage source={errors.fname} />
                        </div>
                        <div className="lg:col-6 sm:col-12">
                            <label className="form-label fw-bold">Last Name</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light">
                                    <RiUserLine size={18} />
                                </span>
                                <Controller
                                    name="lname"
                                    control={control}
                                    render={({ field }) => (
                                        <Input
                                            id={field.name}
                                            size="lg"
                                            value={field.value}
                                            onChange={value => field.onChange(value)}
                                            placeholder="Last Name"
                                        />
                                    )}
                                />
                            </div>
                            <ErrorMessage source={errors.lname} />
                        </div>
                    </div>
                    <div className="row g-6 mb-3 mb-7">
                        <div className="lg:col-6 sm:col-12">
                            <Form.Label className="form-label fw-bold">Email</Form.Label>
                            <Form.Group className="input-group">
                                <span className="input-group-text bg-light">
                                    <RiMailLine size={18} />
                                </span>
                                <Controller
                                    name="email"
                                    control={control}
                                    render={({ field }) => (
                                        <Input
                                            id={field.name}
                                            size="lg"
                                            type="email"
                                            value={field.value}
                                            onChange={value => field.onChange(value)}
                                            placeholder="Email"
                                        />
                                    )}
                                />
                            </Form.Group>
                            <ErrorMessage source={errors.email} />
                        </div>
                        <div className="lg:col-6 sm:col-12">
                            <label className="form-label fw-bold">Phone No.</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light">
                                    <MdLocalPhone size={18} />
                                </span>
                                <Controller
                                    name="phone_no"
                                    control={control}
                                    render={({ field }) => (
                                        <Input
                                            id={field.name}
                                            size="lg"
                                            type="number"
                                            value={field.value}
                                            onChange={value => field.onChange(value)}
                                            placeholder="Phone Number"
                                        />
                                    )}
                                />
                            </div>
                            <ErrorMessage source={errors.phone_no} />
                        </div>
                    </div>
                    <div className="row g-6 mb-3 mb-7">
                        <div className="lg:col-6 sm:col-12">
                            <Form.Label className="form-label fw-bold">Password</Form.Label>
                            <Form.Group className="input-group">
                                <span className="input-group-text bg-light">
                                    <RiLockLine size={18} />
                                </span>
                                <Controller
                                    name="pw"
                                    control={control}
                                    render={({ field }) => (
                                        <PasswordInput 
                                            value={password} 
                                            size="lg"
                                            onChange={value => {
                                                setPassword(value);
                                                field.onChange(value);
                                            }} 
                                            placeholder="Enter your password" 
                                        />
                                    )}
                                />
                            </Form.Group>
                            <PasswordStrengthMeter level={level} label={strengthLabels[level]} />
                            <ErrorMessage source={errors.pw} />
                        </div>
                        <div className="lg:col-6 sm:col-12">
                            <label className="form-label fw-bold">Confirm Password</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light">
                                    <RiLockLine size={18} />
                                </span>
                                <Controller
                                    name="confirm_pw"
                                    control={control}
                                    render={({ field }) => (
                                        <PasswordInput 
                                            id={field.name}
                                            size="lg"
                                            value={field.value} 
                                            onChange={value => field.onChange(value)} 
                                            placeholder="Confirm password" 
                                        />
                                    )}
                                />
                            </div>
                            <ErrorMessage source={errors.confirm_pw} />
                        </div>
                    </div>
                    <div className="d-flex flex-row row justify-content-center container gap-3 md:flex-row-reverse mt-4">
                        <Button appearance="ghost" className="me-2 md:col-4 sm:col-12" color="violet" onClick={handleSubmit(saveCustomerInfo)} >
                            Next
                        </Button>
                        <Button appearance="ghost" color="green" className="me-2 md:col-4 sm:col-12" onClick={handlePrevClicked}>
                            Previous
                        </Button>
                    </div>
                </div>
            </Form>
        </div>
    )
}

export default ClientProfile;
