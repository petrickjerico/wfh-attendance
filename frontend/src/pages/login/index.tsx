import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../shared/components/buttons/button";
import Input from "../../shared/components/text-fields/input";

export default function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    })
      .then(async (response) => {
        const data = await response.json();
        if (response.ok) {
          navigate("/dashboard", { state: { user: data } });
        } else {
          setError("Invalid username or password");
        }
      })
      .catch((err) => {
        setError("Invalid username or password");
        console.error(err);
      });
  };

  return (
    <div>
      <h1>Login Page</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleLogin();
        }}
      >
        <div>
          <label htmlFor="username">Username</label>
          <Input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            id="username"
            name="username"
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <Input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            id="password"
            name="password"
          />
        </div>
        <Button type="submit">Log In</Button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
    </div>
  );
}
