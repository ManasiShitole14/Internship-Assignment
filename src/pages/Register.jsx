import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes",
  });

  const handleSubmit = () => {
    if (
      !form.name ||
      !form.phone ||
      !form.email ||
      !form.password
    ) {
      alert("Please fill all required fields");
      return;
    }

    if (!form.email.includes("@")) {
      alert("Enter a valid email");
      return;
    }

    localStorage.setItem(
      "user",
      JSON.stringify(form)
    );

    navigate("/account");
  };

  return (
    <div className="container">
      <h1>Create your PopX account</h1>

      <input
        placeholder="Full Name"
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <input
        placeholder="Phone Number"
        onChange={(e) =>
          setForm({ ...form, phone: e.target.value })
        }
      />

      <input
        placeholder="Email Address"
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />

      <input
        placeholder="Company Name"
        onChange={(e) =>
          setForm({ ...form, company: e.target.value })
        }
      />

      <p style={{ marginTop: "15px" }}>
        Are you an Agency?
      </p>

      <div style={{ marginTop: "10px" }}>
        <label>
          <input
            type="radio"
            checked={form.agency === "Yes"}
            onChange={() =>
              setForm({ ...form, agency: "Yes" })
            }
          />
          Yes
        </label>

        <label style={{ marginLeft: "20px" }}>
          <input
            type="radio"
            checked={form.agency === "No"}
            onChange={() =>
              setForm({ ...form, agency: "No" })
            }
          />
          No
        </label>
      </div>

      <button
        className="primary-btn"
        onClick={handleSubmit}
      >
        Create Account
      </button>
    </div>
  );
}