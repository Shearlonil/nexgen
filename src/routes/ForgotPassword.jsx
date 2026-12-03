import SEO from "../components/SEO";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import BubbleButton from "../components/BubbleButton";
import Input from "../components/Input";

export default function ForgotPassword() {
  const [formData, setFormData] = useState({
    email: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email) {
      setError("Please enter your email address");
      return;
    }

    setLoading(true);

    console.log("Password reset requested for:", formData.email);

    setTimeout(() => {
      setLoading(false);
      navigate("/login");
    }, 1000);
  };

  return (
    <section className="min-vh-100 d-flex align-items-center justify-center pt-3 pb-2">
      <SEO
        title="Forgot Password | Nexgen Automotive"
        description="Reset your Nexgen Automotive account password."
        url="https://nexgenauto.ng/forgot-password"
      />
      <div className="container">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-4">
            <Link to="/" className="d-inline-block mb-3">
              <span className="fw-bold fs-1 tracking-tight text-primary">
                NEXGEN
              </span>
            </Link>
            <h1 className="fs-1 fw-bold mb-2">Forgot Password</h1>
            <p className="text-body-secondary">
              Enter your email to reset your password
            </p>
          </div>

          <div className="card p-3">
            {error && (
              <div className="bg-brand-light border border-brand-lighter text-brand-dark px-3 py-2 rounded-lg mb-3 fs-6">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              <Input
                label="Email Address"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />

              <BubbleButton type="submit" variant="primary" className="w-100">
                {loading ? "Sending..." : "Reset Password"}
              </BubbleButton>
            </form>

            <div className="mt-3 text-center">
              <p className="text-body-secondary fs-6">
                Remember your password?{" "}
                <Link
                  to="/login"
                  className="text-primary fw-medium hover:text-primary-dark"
                >
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
