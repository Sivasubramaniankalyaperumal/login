import AuthLayout from "../components/AuthLayout";
import Input from "../components/Input";
import GoogleButton from "../components/GoogleButton";
import { Link } from "react-router-dom";

export default function Signup() {
  return (
    <AuthLayout
      title="Create account"
      subtitle="Start create"
    >
      <GoogleButton text="Sign up with Google" />

      <Input label="Full Name" placeholder="Siva zubramayan" />
      <Input label="Email" placeholder="sz@gmail.com" />
      <Input label="Password" type="password" />
      <Input label="Confirm Password" type="password" />

      <button className="primary-btn">Sign up</button>

      <p className="bottom-text">
        Already have an account? <Link to="/">Log in</Link>
      </p>
    </AuthLayout>
  );
}
