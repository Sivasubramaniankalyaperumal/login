import AuthLayout from "../components/AuthLayout";
import Input from "../components/Input";
import GoogleButton from "../components/GoogleButton";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <AuthLayout title="Welcome back!" subtitle="Please enter your details">
      <GoogleButton text="Log in with Google" />

      <Input label="Email" placeholder="sz@gmail.com" />
      <Input label="Password" type="password" />

      <div className="options">
        <label>
          <input type="checkbox" /> Remember for 30 days
        </label>
        <span className="link">Forgot password?</span>
      </div>

      <button className="primary-btn">Log in</button>

      <p className="bottom-text">
        Don't have an account? <Link to="/signup">Sign up</Link>
      </p>
    </AuthLayout>
  );
}
