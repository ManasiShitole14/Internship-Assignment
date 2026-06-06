import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div style={{ marginTop: "65vh" }}>
        <h1>Welcome to PopX</h1>

        <p>
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit.
        </p>

        <button
          style={{
            background: "#6C25FF",
            color: "white",
            marginTop: "20px",
          }}
          onClick={() => navigate("/register")}
        >
          Create Account
        </button>

        <button
          style={{
            background: "#CEBAFB",
            marginTop: "10px",
          }}
          onClick={() => navigate("/login")}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}