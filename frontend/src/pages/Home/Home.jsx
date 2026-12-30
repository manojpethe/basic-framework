import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main>
      <h1>Welcome Home</h1>
      <p>This is the public landing page.</p>
      <nav>
        <Link to="/login">Go to Login</Link> |{" "}
        <Link to="/dashboard">Go to Dashboard</Link>
      </nav>
    </main>
  );
}