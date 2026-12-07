import { Tabs, Placeholder, Button, Badge } from "rsuite";
import { Controller, useForm } from "react-hook-form";
import { GrServices } from "react-icons/gr";
import { services } from "../../../utils/data";

const ServiceRequired = ({ handlePrevClicked }) => {
    
    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm({
        // resolver: yupResolver(schema),
        defaultValues: {
            fname: "",
            // lname: "",
            // email: "",
            // phone: "",
        },
    });

    const buildCard = (service) => {
        return <div className="shadow p-6 m-5" key={service.id}>
            <h3 className="fs-lg fw-semibold mb-3 text-purple-600">{service.title}</h3>
            <p className="fs-md mb-6">
                {service.description}
            </p>
            <p>{service.price ? service.price : 0}</p>
            <span className="login-button py-3 px-6 btn btn-outline theme-accent" >
                Add
            </span>
        </div>
    }

    return (
       <div className="mb-12 row md:col-8 lg:col-10 sm:col-12 mx-auto color-scheme-light">
        <div className="card p-6 lg:p-8 xl:p-10 space-y-6">
            <div className="d-flex justify-content-between">
                <h3 className="text-lg lg:text-xl font-semibold mb-4 pb-2">Services Required</h3>
                <Badge content={0}>
                    <GrServices size={30}  />
                </Badge>
            </div>
            <hr />
            <Tabs defaultActiveKey="1">
                <Tabs.Tab eventKey="1" title="Free Services">
                    {services.map(service => buildCard(service))}
                </Tabs.Tab>
                <Tabs.Tab eventKey="2" title="Paid Services">
                    {services.map(service => buildCard(service))}
                </Tabs.Tab>
            </Tabs>
            <div className="d-flex flex-row row justify-content-center container gap-3 md:flex-row-reverse mt-4">
                <Button appearance="ghost" className="me-2 md:col-4 sm:col-12" color="violet" >
                    Next
                </Button>
                <Button appearance="ghost" color="green" className="me-2 md:col-4 sm:col-12" onClick={handlePrevClicked}>
                    Previous
                </Button>
            </div>
        </div>
        </div>
    );
}

export default ServiceRequired;
