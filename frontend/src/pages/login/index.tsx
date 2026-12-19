import styled from "@emotion/styled";
import { Button, Stack, TextField, Typography } from "@mui/material";
import Card from "@mui/material/Card";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../shared/context/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();

  const { login, isAuthenticated } = useAuth();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/attendance");
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = async () => {
    try {
      console.log(
        "Attempting login with username and password:",
        identifier,
        password,
      );
      await login(identifier, password);
    } catch (err) {
      setError("Invalid username/email or password");
    }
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
                label="Username or Email"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                id="identifier"
                name="identifier"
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
