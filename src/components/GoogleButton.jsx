export default function GoogleButton({ text }) {
  return (
    <button className="google-btn">
      <img
        src="https://www.svgrepo.com/show/475656/google-color.svg"
        alt="google"
      />
      {text}
    </button>
  );
}
