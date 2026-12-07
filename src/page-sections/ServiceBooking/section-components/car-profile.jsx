import { useEffect, useState } from "react";
import { Form, Input, PasswordInput, PasswordStrengthMeter, Button } from "rsuite";
import { FaCar } from "react-icons/fa";
import { Controller, useForm } from "react-hook-form";
import AsyncSelect from 'react-select/async';
import Select from "react-select";
import { yupResolver } from '@hookform/resolvers/yup';

import ErrorMessage from "../../../components/ErrorMessage";
import { schema } from "../../../utils/yup-schema-validator/client-schema";
import { useAuthUser } from "../../../app-context/user-context";
import { carSearchTypeOptions } from "../../../utils/data";

const CarProfile = ({ currentStep, profile, saveCarProfile, handlePrevClicked, asyncCarSearch }) => {
    const { authUser } = useAuthUser();
    const user = authUser();

	const [carMakeOptions, setCarMakeOptions] = useState([]);
	const [carMakeLoading, setCarMakeLoading] = useState(true);

	const [carModelOptions, setCarModelOptions] = useState([]);
	const [carModelLoading, setCarModelLoading] = useState(true);

	const [bodyTypeOptions, setBodyTypeOptions] = useState([]);
	const [bodyTypeLoading, setBodyTypeLoading] = useState(true);

	const [carYearOptions, setCarYearOptions] = useState([]);
	const [carYearLoading, setCarYearLoading] = useState(true);

    const [ carOptions, setCarOptions ] = useState(null);

    const {
        handleSubmit,
        control,
        setValue,
        formState: { errors },
    } = useForm({
        // resolver: yupResolver(schema),
        defaultValues: {
            car_make: "",
            car_model: "",
            body_type: "",
            year: "",
            vin: "",
            reg_no: ""
        },
    });
        
    useEffect(() => {
        if(profile){
            setValue('make', profile.make);
            setValue('model', profile.model);
            setValue('body_type', profile.body_type);
            setValue('year', profile.year);
            setValue('vin', profile.vin);
            setValue('reg_no', profile.reg_no);
        }
    }, []);

    const saveCarInfo = (data) => {
        saveCarProfile(data);
    }

    //  Handle car selection change
    const handleCarChange = (selectedCourse) => {
        const arr = [];
        return arr;
    };

    return (
        <div className="mb-12 row md:col-8 lg:col-10 sm:col-12 mx-auto color-scheme-light">
            <Form className="card p-6 lg:p-8 xl:p-10 space-y-6">
                {/* Car Information */}
                <div>
                    <h3 className="text-lg lg:text-xl font-semibold mb-4 pb-2">Car Information</h3>
                    <hr />
                    {user && <div className="row g-6 mb-3 mb-7 mt-7 shadow p-8 md:p-12 rounded">
                        <div className="lg:col-6 sm:col-12">
                            <Form.Label className="form-label fw-bold text-purple-600">Search From Your List Of Cars</Form.Label>
                            <Form.Group className="input-group">
                                <span className="input-group-text bg-light">
                                    <FaCar size={18} />
                                </span>
                                <Controller
                                    name="car_make"
                                    control={control}
                                    render={({ field: { onChange, value } }) => (
                                        <AsyncSelect
                                            name="course"
                                            value={value}
                                            className="text-dark w-100"
                                            isClearable
                                            // getOptionLabel={getOptionLabel}
                                            getOptionValue={(option) => option}
                                            // defaultValue={initialObject}
                                            defaultOptions={carOptions}
                                            cacheOptions
                                            loadOptions={asyncCarSearch}
                                            onChange={(val) => {
                                                onChange(val);
                                                handleCarChange(val)
                                            }}
                                        />
                                    )}
                                />
                            </Form.Group>
                            <ErrorMessage source={errors.car_search} />
                        </div>
                        <div className="lg:col-6 sm:col-12">
                            <label className="form-label fw-bold text-purple-600">Search By</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light">
                                    <FaCar size={18} />
                                </span>
                                <Controller
                                    name="search_by"
                                    control={control}
                                    render={({ field: { onChange, value } }) => (
                                        <Select
                                            required
                                            name="search_by"
                                            placeholder="Car Model..."
                                            className="text-dark w-100"
                                            defaultValue={carSearchTypeOptions[0]}
                                            options={carSearchTypeOptions}
                                            value={value}
                                            onChange={(val) => { onChange(val) }}
                                        />
                                    )}
                                />
                            </div>
                            <ErrorMessage source={errors.search_by} />
                        </div>
                    </div>}
                    <div className="row g-6 mb-3 mb-7">
                        <div className="lg:col-6 sm:col-12">
                            <Form.Label className="form-label fw-bold">Car Make</Form.Label>
                            <Form.Group className="input-group">
                                <span className="input-group-text bg-light">
                                    <FaCar size={18} />
                                </span>
                                <Controller
                                    name="car_make"
                                    control={control}
                                    render={({ field: { onChange, value } }) => (
                                        <Select
                                            required
                                            name="car_make"
                                            placeholder="Car Make..."
                                            className="text-dark w-100"
                                            isLoading={carMakeLoading}
                                            options={carMakeOptions}
                                            value={value}
                                            onChange={(val) => { onChange(val) }}
                                        />
                                    )}
                                />
                            </Form.Group>
                            <ErrorMessage source={errors.car_make} />
                        </div>
                        <div className="lg:col-6 sm:col-12">
                            <label className="form-label fw-bold">Car Model</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light">
                                    <FaCar size={18} />
                                </span>
                                <Controller
                                    name="car_model"
                                    control={control}
                                    render={({ field: { onChange, value } }) => (
                                        <Select
                                            required
                                            name="car_model"
                                            placeholder="Car Model..."
                                            className="text-dark w-100"
                                            isLoading={carModelLoading}
                                            options={carModelOptions}
                                            value={value}
                                            onChange={(val) => { onChange(val) }}
                                        />
                                    )}
                                />
                            </div>
                            <ErrorMessage source={errors.car_model} />
                        </div>
                    </div>
                    <div className="row g-6 mb-3 mb-7">
                        <div className="lg:col-6 sm:col-12">
                            <Form.Label className="form-label fw-bold">Body Type</Form.Label>
                            <Form.Group className="input-group">
                                <span className="input-group-text bg-light">
                                    <FaCar size={18} />
                                </span>
                                <Controller
                                    name="body_type"
                                    control={control}
                                    render={({ field: { onChange, value } }) => (
                                        <Select
                                            required
                                            name="body_type"
                                            placeholder="Body Type..."
                                            className="text-dark w-100"
                                            isLoading={bodyTypeLoading}
                                            options={bodyTypeOptions}
                                            value={value}
                                            onChange={(val) => { onChange(val) }}
                                        />
                                    )}
                                />
                            </Form.Group>
                            <ErrorMessage source={errors.body_type} />
                        </div>
                        <div className="lg:col-6 sm:col-12">
                            <label className="form-label fw-bold">Year</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light">
                                    <FaCar size={18} />
                                </span>
                                <Controller
                                    name="year"
                                    control={control}
                                    render={({ field: { onChange, value } }) => (
                                        <Select
                                            required
                                            name="year"
                                            placeholder="Year..."
                                            className="text-dark w-100"
                                            isLoading={carYearLoading}
                                            options={carYearOptions}
                                            value={value}
                                            onChange={(val) => { onChange(val) }}
                                        />
                                    )}
                                />
                            </div>
                            <ErrorMessage source={errors.year} />
                        </div>
                    </div>
                    <div className="row g-6 mb-3 mb-7">
                        <div className="lg:col-6 sm:col-12">
                            <Form.Label className="form-label fw-bold">Registration No.</Form.Label>
                            <Form.Group className="input-group">
                                <span className="input-group-text bg-light">
                                    <FaCar size={18} />
                                </span>
                                <Controller
                                    name="reg_no"
                                    control={control}
                                    render={({ field }) => (
                                        <Input
                                            id={field.name}
                                            size="lg"
                                            type="number"
                                            value={field.value}
                                            onChange={value => field.onChange(value)}
                                            placeholder="Registration Number"
                                        />
                                    )}
                                />
                            </Form.Group>
                            <ErrorMessage source={errors.reg_no} />
                        </div>
                        <div className="lg:col-6 sm:col-12">
                            <label className="form-label fw-bold">VIN No.</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light">
                                    <FaCar size={18} />
                                </span>
                                <Controller
                                    name="vin"
                                    control={control}
                                    render={({ field }) => (
                                        <Input
                                            id={field.name}
                                            size="lg"
                                            type="number"
                                            value={field.value}
                                            onChange={value => field.onChange(value)}
                                            placeholder="VIN Number"
                                        />
                                    )}
                                />
                            </div>
                            <ErrorMessage source={errors.vin} />
                        </div>
                    </div>
                    <div className="d-flex flex-row row justify-content-center container gap-3 md:flex-row-reverse mt-4">
                        <Button appearance="ghost" className="me-2 md:col-4 sm:col-12" color="violet" onClick={handleSubmit(saveCarInfo)} >
                            Next
                        </Button>
                        {currentStep > 1 && <Button appearance="ghost" color="green" className="me-2 md:col-4 sm:col-12" onClick={handlePrevClicked}>
                            Previous
                        </Button>}
                    </div>
                </div>
            </Form>
        </div>
    )
}

export default CarProfile;
