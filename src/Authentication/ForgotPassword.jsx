import {
  Typography,
  Card,
  Box,
  IconButton,
  Button,
  Stack,
  TextField,
} from "@mui/material";
import Logo from "../components/logo";
import Footer from "../components/footer";
import { InputAdornment } from "@mui/material";
import { OutlinedInput } from "@mui/material";
import { FaEyeSlash } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
export default function ForgotPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [payload, setPayload] = useState("");

  const [isChangePassord, setIsChangePassword] = useState(false);
  const navigate = useNavigate();
  const { data } = useQuery({
    queryKey: ["fetch_email"],
    queryFn: async () => {
      const response = await axios.get(
        `https://kicks-backend-production.vercel.app/changepassword/${phone}`,
      );

      const data = response.data;
      return data;
    },
    enabled: isOpen,
    onSuccess: (data) => {
      setIsOpen(false);
      setIsChangePassword(false);
      toast("Change your Password below", {
        position: "top-center",
      });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        toast(error.response.data.message, {
          position: "top-center",
          type: "error",
        });
      } else {
        toast("Something Went wrong", {
          position: "top-center",
          type: "error",
        });
      }
    },
  });

  const { isFetching } = useQuery({
    queryKey: ["change_password"],
    queryFn: async () => {
      const res = await axios.patch(
        "https://kicks-backend-production.vercel.app/patchpassword",
        payload,
      );
      return res.data;
    },
    onSuccess: () => {
      setIsChangePassword(false);
      toast("Successfully Changed Your Password", {
        position: "top-center",
        type: "error",
      });
      navigate("/viewproducts");
    },
    onError: (e) => {
      setIsChangePassword(false);
      if (axios.isAxiosError(e)) {
        toast(e.response.data.message, {
          position: "top-center",
          type: "error",
        });
      } else {
        toast("Please try to refresh your page", {
          position: "top-center",
          type: "error",
        });
      }
    },
    enabled: isChangePassord,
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

  function handleEmailCheck() {
    if (!phone) {
      toast("Enter Your Phone Number", {
        position: "top-center",
        type: "error",
      });
    } else {
      setIsOpen(true);
    }
  }

  async function handleChangePassword() {
    if (!password | !confirmPassword) {
      toast("Supply all the fields", { position: "top-center", type: "error" });
      return;
    } else if (password !== confirmPassword) {
      toast("Passwords Must Match", { position: "top-center", type: "error" });
      return;
    } else {
      const payload = {
        password,
        phone,
      };
      if (payload) {
        setPayload(payload);
      }
      setIsChangePassword(true);
    }
  }
  return (
    <Stack
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Logo />
      {toast && <ToastContainer>{toast}</ToastContainer>}
      <Typography textAlign={"center"} variant="h3">
        Change Password
      </Typography>
      {data ? (
        <Card
          sx={{
            display: "flex",
            flexDirection: "column",
            marginBottom: "200px",
            marginTop: "2rem",
            width: {
              xs: "350px",
              sm: "500px",
              md: "600px",
              lg: "600px",
              xl: "600px",
            },
          }}
        >
          <Typography textAlign={"center"} variant={"h4"}>
            Enter Your Passwords Here
          </Typography>
          <Box
            sx={{
              margin: "5px",
              display: "flex",
              flexDirection: "column",
              gap: "5px",
            }}
          >
            <OutlinedInput
              label="Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              placeholder="Enter New Password"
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
              label="Password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
              }}
              placeholder="ConfirmPassword"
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
              sx={{ color: "blue" }}
              onClick={(event) => {
                event.preventDefault;
                handleChangePassword();
              }}
            >
              Change Password
            </Button>
          </Box>
        </Card>
      ) : (
        <Card
          sx={{
            width: {
              xs: "350px",
              sm: "500px",
              md: "600px",
              lg: "600px",
              xl: "600px",
            },
          }}
        >
          <Typography variant="h5" textAlign={"center"}>
            Enter Your PhoneNumber Here
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <TextField
              label="PhoneNumber"
              onChange={(e) => {
                setPhone(e.target.value);
              }}
            >
              Phone Number
            </TextField>

            <Button
              onClick={(e) => {
                e.preventDefault;
                handleEmailCheck();
              }}
              disabled={isFetching}
            >
              Click To Change Password
            </Button>
          </Box>
        </Card>
      )}

      <Footer />
    </Stack>
  );
}
