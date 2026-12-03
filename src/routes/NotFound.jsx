import { Link } from "react-router-dom";
import BubbleButton from "../components/BubbleButton";

export default function NotFound() {
  return (
    <section className="min-vh-100dvh d-flex align-items-center justify-center text-center">
      <div className="container">
        <h1 className="fs-1 fw-bold mb-3 text-primary">404</h1>
        <h2 className="fs-3 fw-semibold mb-3">Page Not Found</h2>
        <p className="text-body-secondary fs-5 fs-lg-lg mb-5 max-w-xl mx-auto">
          Sorry, we couldn't find the page you're looking for.
        </p>
        <Link to="/">
          <BubbleButton variant="primary">Go to Homepage</BubbleButton>
        </Link>
      </div>
    </section>
  );
}
