import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    const user = JSON.parse(
      localStorage.getItem("user")
    );

    if (
      user &&
      user.email === email &&
      user.password === password
    ) {
      navigate("/account");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="container">
      <h1>Signin to your PopX account</h1>

      <p className="subtitle">
        Lorem ipsum dolor sit amet,
        consectetur adipiscing elit.
      </p>

      <input
        placeholder="Email Address"
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <button
        className="login-btn"
        onClick={login}
      >
        Login
      </button>
    </div>
  );
}