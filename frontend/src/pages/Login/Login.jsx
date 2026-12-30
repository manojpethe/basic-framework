import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect back to the page they tried to visit, or default to /dashboard
  const redirectTo = location.state?.from?.pathname || "/home";

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login (replace with your API call)
    localStorage.setItem("token", "demo-token");
    navigate(redirectTo, { replace: true });
  };

  return (
    <main>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Sign In</button>
      </form>
    </main>
  );
}
