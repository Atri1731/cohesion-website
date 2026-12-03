import { Link } from "react-router-dom";
import "./Signup.css";

export default function Signup() {
  return (
    <section className="signup-page">
      <div className="signup-container">
        <Link to="/" className="signup-back">
          ← Back to Home
        </Link>

        <h1>Create an account</h1>
        <p>Join us and let's build something great together.</p>

        <form className="signup-form">
          <label>Full Name</label>
          <input type="text" placeholder="Enter your full name" required />

          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Password</label>
          <input type="password" placeholder="Create a password" required />

          <button type="submit">Create Account ↗</button>
        </form>

        <p className="signup-note">
          Already have an account? <Link to="/">Go Home</Link>
        </p>
      </div>
    </section>
  );
}