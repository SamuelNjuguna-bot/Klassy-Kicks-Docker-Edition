import { Stack, Typography, Box } from "@mui/material";
import logo from "../assets/Logo/logo.jpeg";
function Logo() {
  return (
    <Stack>
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        flexDirection="column"
      >
        <img
          src={logo}
          alt="logo"
          style={{
            width: "150px",
            height: "150px",
            borderRadius: "100px",
            objectFit: "cover",
          }}
        />
        <Typography
          variant="h4"
          component="h1"
          alignItems="c"
          marginLeft="10px"
        >
          Klassy Kicks
        </Typography>
      </Box>
    </Stack>
  );
}

export default Logo;
