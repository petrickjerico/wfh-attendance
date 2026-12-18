import styled from "@emotion/styled";
import { Button, Stack, TextField, Typography } from "@mui/material";
import Card from "@mui/material/Card";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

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
    <StyledDiv>
      <StyledCard variant="outlined">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleLogin();
          }}
        >
          <Stack spacing={4} direction="column">
            <Stack direction="column">
              <Typography variant="h4">WFH Attendance</Typography>
              <Typography variant="subtitle1">
                Please log in to continue
              </Typography>
            </Stack>
            <Stack spacing={2} direction="column">
              <TextField
                error={!!error}
                helperText={error}
                label="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                id="username"
                name="username"
              />
              <TextField
                error={!!error}
                helperText={error}
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                id="password"
                name="password"
              />
            </Stack>
            <Button type="submit" variant="contained">
              Log In
            </Button>
          </Stack>
        </form>
      </StyledCard>
    </StyledDiv>
  );
}

const StyledCard = styled(Card)`
  min-width: 40%;
  margin: 100px auto;
  padding: 20px;
`;

const StyledDiv = styled("div")`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
`;
