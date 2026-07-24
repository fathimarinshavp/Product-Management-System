import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const login = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/Login",
        user
      );

      localStorage.setItem("token", res.data.token);

      alert(res.data.msg);
      navigate("/home");
    } catch (err) {
      alert(err.response?.data?.msg || "Login Failed");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "90vh",
      }}
    >
      <form
        onSubmit={login}
        style={{
          width: "300px",
          padding: "20px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Login</h2>

       <input
  type="email"
  name="email"
  placeholder="Email"
  onChange={handleChange}
  style={{
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    boxSizing: "border-box",
  }}
/>

<input
  type="password"
  name="password"
  placeholder="Password"
  onChange={handleChange}
  style={{
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    boxSizing: "border-box",
  }}
/>

<button
  type="submit"
  style={{
    width: "100%",
    padding: "10px",
    boxSizing: "border-box",
    backgroundColor: "#6d68ef",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  }}
>
  Login
</button>
      </form>
    </div>
  );
}

export default Login;