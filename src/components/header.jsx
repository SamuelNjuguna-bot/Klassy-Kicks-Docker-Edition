import { Stack, Card, Button } from "@mui/material";
import Logo from "./logo";
import { useNavigate } from "react-router-dom";
function Header() {
  const navigate = useNavigate();
  return (
    <Stack>
      <Logo />
      <Card
        variant="contained"
        elevation={3}
        sx={{
          display: "flex",
          justifyContent: "space-evenly",
          alignItems: "center",
          marginX: "20px",
          marginTop: "20px",
          bgcolor: "#E5E4E2",
        }}
      >
        <Button
          onClick={() => {
            navigate("/signup");
          }}
        >
          Join Us
        </Button>
        <Button
          onClick={() => {
            navigate("/login");
          }}
        >
          Sign In
        </Button>
        <Button
          variant="contained"
          sx={{ bgcolor: "#FF1493" }}
          onClick={() => {
            navigate("/viewproducts");
          }}
        >
          View Products
        </Button>
      </Card>
    </Stack>
  );
}

export default Header;
