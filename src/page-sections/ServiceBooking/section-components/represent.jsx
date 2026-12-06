import Images from "../../../assets/Images";
import BubbleButton from "../../../components/BubbleButton";

const Represent = ({next}) => {
    return (
        <div className="row g-6 mx-auto d-flex justify-content-center mb-12" style={{marginTop: '60px'}}>
            <div className="col-12 md:col-6 lg:col-3">
                <div className="testimonial-card h-100 d-flex flex-column justify-content-between">
                    <div className="mb-4">
                        <img src={Images.users} width="55px" height="55px" className="mb-3" />
                    </div>

                    {/* Content */}
                    <p className="fs-md mb-6">
                        I am an <b>Individual</b> seeking premium autocare & services
                    </p>

                    <BubbleButton variant="secondary" className="w-100" onClick={() => next(0)}>Next</BubbleButton>
                </div>
            </div>
            <div className="col-12 md:col-6 lg:col-3">
                <div className="testimonial-card h-100 d-flex flex-column justify-content-between">
                    <div className="mb-4">
                        <img src={Images.organization_one} width="55px" height="55px" className="mb-3" />
                    </div>

                    {/* Content */}
                    <p className="fs-md mb-6">
                        We are an <b>Organization</b> seeking premium autocare & services
                    </p>

                    <BubbleButton variant="secondary" className="w-100" onClick={() => next(1)}>
                        Next
                    </BubbleButton>
                </div>
            </div>
        </div>
    )
}

export default Represent;
