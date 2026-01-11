import { useState } from "react";

export default function Input({ label, type = "text", placeholder }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="input-group">
      <label>{label}</label>
      <div className="input-wrapper">
        <input
          type={isPassword && show ? "text" : type}
          placeholder={placeholder}
        />
        {isPassword && (
          <span className="eye" onClick={() => setShow(!show)}>
            👁
          </span>
        )}
      </div>
    </div>
  );
}
