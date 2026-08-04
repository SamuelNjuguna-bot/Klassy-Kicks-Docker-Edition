import * as React from "react";
import {
  Stack,
  Card,
  Box,
  Typography,
  TextField,
  Button,
  Alert,
  IconButton,
} from "@mui/material";
import Footer from "../components/footer";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import createUser from "../userStore/userStore";
import { useNavigate } from "react-router-dom";
import Logo from "../components/logo";
import { InputAdornment } from "@mui/material";
import { OutlinedInput } from "@mui/material";
import { FaEyeSlash } from "react-icons/fa";
import { FaEye } from "react-icons/fa";

function Login() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [severError, setServerError] = useState("");
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const userData = createUser((state) => {
    return state.setUserInfo;
  });

  const navigate = useNavigate();

  const { isPending, mutate, data } = useMutation({
    mutationKey: ["user_login"],
    mutationFn: async () => {
      const response = await axios.post(
        "https://kicks-backend-production.vercel.app/login",
        { identifier, password },
        { withCredentials: true },
      );
      return response.data;
    },
    onSuccess: (data) => {
      userData(data);
      setSuccess("Successfully Logged in");
      navigate("/viewProducts");
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        setServerError(error.response.data.message);
      } else {
        setServerError("Mmmmmmmmmmh  something went wrong !!!");
      }
    },
  });

  function handleLogin() {
    setServerError("");
    setFormError("");
    if (!password | !identifier) {
      setFormError("All fields recquired");
    } else {
      mutate();
    }
  }

  function handlePasswordVisibility() {
    setShowPassword((show) => !show);
  }

  function handleMouseDown(event) {
    event.preventDefault();
  }
  function handleMouseUp(event) {
    event.preventDefault();
  }

  async function handleChangePassword() {
    navigate("/forgotpassword");
  }
  return (
    <>
      <Logo />
      <Stack
        sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        <Typography
          textAlign="center"
          variant="h3"
          component="h1"
          marginBottom="20px"
        >
          Login Below
        </Typography>

        <Card
          sx={{
            display: "flex",
            flexDirection: "column",
            marginBottom: "200px",
            width: {
              xs: "350px",
              sm: "500px",
              md: "600px",
              lg: "600px",
              xl: "600px",
            },
          }}
        >
          {severError && <Alert severity="error">{severError}</Alert>}
          {formError && <Alert severity="error">{formError}</Alert>}
          {success && <Alert severity="success">{success}</Alert>}
          <Box
            sx={{
              margin: "5px",
              display: "flex",
              flexDirection: "column",
              gap: "5px",
            }}
          >
            <TextField
              label="Username or Email"
              value={identifier}
              onChange={(e) => {
                setIdentifier(e.target.value);
              }}
            >
              Username
            </TextField>
            <OutlinedInput
              label="Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              placeholder="Password"
              type={showPassword ? "text" : "password"}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    onMouseDown={handleMouseDown}
                    onMouseUp={handleMouseUp}
                    onClick={handlePasswordVisibility}
                  >
                    {showPassword ? <FaEye /> : <FaEyeSlash />}
                  </IconButton>
                </InputAdornment>
              }
            ></OutlinedInput>
            <Button
              fullWidth
              onClick={handleLogin}
              variant="contained"
              disabled={isPending}
            >
              Login
            </Button>
            <Button
              fullWidth
              sx={{ color: "blue" }}
              onClick={(event) => {
                event.preventDefault;
                handleChangePassword();
              }}
            >
              Forgot Password ? Click Here To Update.
            </Button>
            <Button
              sx={{ color: "red" }}
              fullWidth
              onClick={() => {
                navigate("/signup");
              }}
            >
              Dont have an account ? Create One Here 😊{" "}
            </Button>
          </Box>
        </Card>
        <Box width="100%" marginX="200px">
          <Footer />
        </Box>
      </Stack>
    </>
  );
}

export default Login;
