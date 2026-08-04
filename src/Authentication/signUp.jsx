import {
  Stack,
  Box,
  Typography,
  TextField,
  Card,
  Button,
  Alert,
  IconButton,
} from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import Footer from "../components/footer";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Logo from "../components/logo";
import { OutlinedInput, InputAdornment } from "@mui/material";
import { FaEyeSlash } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
function SignUp() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [formError, setFormError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [success, setSuccess] = useState("");
  const [registrationError, setRegistrationError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState("");

  const navigate = useNavigate();

  const { mutate, data, isPending } = useMutation({
    mutationKey: ["create_user"],
    mutationFn: async () => {
      const response = await axios.post(
        "https://kicks-backend-production.vercel.app/signup",
        {
          username,
          email,
          password,
          phone,
        },
      );

      return response.data;
    },
    onSuccess: (data) => {
      setSuccess(data.message);
      navigate("/login");
    },
    onError: (e) => {
      if (axios.isAxiosError(e)) {
        setRegistrationError(e.response.data.message);
      } else {
        setRegistrationError("Something Went Wrong Contact Admin");
      }
    },
  });

  function handlePasswordVisibility() {
    setShowPassword((show) => !show);
  }

  function handleMouseDown(event) {
    event.preventDefault();
  }
  function handleMouseUp(event) {
    event.preventDefault();
  }

  function handleSignUp() {
    setFormError(false);
    setPasswordError("");
    setRegistrationError("");
    setSuccess("");
    if (!email | !password | !confirmPassword | !username | !phone) {
      setFormError(true);
      return;
    }
    if (password != confirmPassword) {
      setPasswordError("Password MUST Match");
    } else {
      mutate();
    }
  }
  return (
    <>
      <Logo />
      <Stack
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="800px"
      >
        <Typography
          textAlign="center"
          variant="h3"
          component="h1"
          marginBottom="20px"
        >
          Sign Up Below
        </Typography>

        <Card>
          <Box
            margin="4.5px"
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "5px",
              width: {
                xs: "300px",
                sm: "300px",
                md: "350px",
                lg: "450px",
                xl: "600px",
              },
            }}
          >
            {formError && (
              <Alert severity="error">All Fields Are Recquired</Alert>
            )}
            {passwordError && (
              <Alert severity="error">Passwords Must Match !!</Alert>
            )}
            {success && <Alert severity="success">{success}</Alert>}
            {registrationError && (
              <Alert severity="error">{registrationError}</Alert>
            )}
            <TextField
              label="Username"
              onChange={(e) => {
                setUsername(e.target.value);
              }}
              value={username}
            ></TextField>
            <TextField
              label="Email"
              type="email"
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              value={email}
            ></TextField>
            <TextField
              label="Phone Number"
              onChange={(e) => {
                setPhone(e.target.value);
              }}
              value={phone}
            ></TextField>
            <OutlinedInput
              placeholder="password"
              label="Password"
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              value={password}
              color={
                password.length > 0 && password.length >= 8
                  ? "success"
                  : "error"
              }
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
            <OutlinedInput
              label="Confirm password"
              placeholder="Confirm password"
              onChange={(e) => {
                setConfirmPassword(e.target.value);
              }}
              value={confirmPassword}
              color={
                confirmPassword.length > 0 &&
                confirmPassword.length >= 8 &&
                confirmPassword === password
                  ? "success"
                  : "error"
              }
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
              variant="contained"
              onClick={handleSignUp}
              disabled={isPending}
            >
              Sign Up
            </Button>
            <Button
              variant="starndrd"
              sx={{ textTransform: "capitalize", color: "#FF1493" }}
              onClick={() => {
                navigate("/login");
              }}
            >
              Already Signed Up ? Click To login
            </Button>
          </Box>
        </Card>
        <Box width="100%">
          <Footer />
        </Box>
      </Stack>
    </>
  );
}

export default SignUp;
