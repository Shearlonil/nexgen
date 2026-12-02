import SEO from "../components/SEO";
import { useState } from "react";
import { Link } from "react-router-dom";
import BubbleButton from "../components/BubbleButton";
import Input from "../components/Input";
import Checkbox from "../components/Checkbox";

export default function SignIn() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!formData.email || !formData.password) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    console.log("Login attempt:", formData.email);

    setTimeout(() => {
      setLoading(false);
      window.location.href = "/";
    }, 1000);
  };

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-12">
      <SEO
        title="Sign In | Nexgen Automotive"
        description="Sign in to your Nexgen Automotive account to manage appointments, view service history, and more."
        url="https://nexgenauto.ng/login"
      />
      <div className="container">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <Link to="/" className="inline-block mb-6">
              <span className="font-bold text-3xl tracking-tight text-purple-600">
                NEXGEN
              </span>
            </Link>
            <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
            <p className="text-gray-600">
              Sign in to access your account
            </p>
          </div>

          <div className="card p-8">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                label="Email Address"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium">
                    Password
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-sm text-purple-600 hover:text-purple-700"
                  >
                    Forgot password?
                  </Link>
                </div>
                <Input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                />
              </div>

              <Checkbox
                label="Remember me for 30 days"
                name="remember"
                checked={formData.remember}
                onChange={handleChange}
              />

              <BubbleButton type="submit" variant="primary" className="w-full">
                {loading ? "Signing in..." : "Sign In"}
              </BubbleButton>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{" "}
                <Link
                  to="/signup"
                  className="text-purple-600 font-medium hover:text-purple-700"
                >
                  Create Account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
