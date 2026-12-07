import * as yup from "yup";

const schema = yup.object().shape({
    fname: yup.string().required("First Name is required"),
    lname: yup.string().required("Last Name is required"),
    pw: yup.string().min(6, "Password must be at least 6 characters").required(),
    confirm_pw: yup.string().oneOf([yup.ref("pw"), null], "Passwords must match").required("Confirm Password is required"),
    phone_no: yup.string()
        .matches(/^\d{10,11}$/, "Invalid phone number")
        .required("Phone number is required"),
    email: yup.string().email("Invalid email").required("Email is required"),
});

export { schema };