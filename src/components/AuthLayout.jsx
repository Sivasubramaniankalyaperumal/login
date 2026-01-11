export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="auth-wrapper">
      <div className="auth-box">
        <div className="logo">hey you!</div>
        <h2>{title}</h2>
        <p className="subtitle">{subtitle}</p>
        {children}
      </div>
    </div>
  );
}
