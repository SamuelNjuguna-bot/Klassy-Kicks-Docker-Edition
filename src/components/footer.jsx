import { Stack, Box, Typography } from "@mui/material";
import logo from "../assets/Logo/logo.jpeg";
import { FaWhatsapp } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa6";
import { FaInstagramSquare } from "react-icons/fa";
import { IoCall } from "react-icons/io5";

function Footer() {
  return (
    <Stack>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-around",
          marginX: "30px",
          flexWrap: "wrap",
          marginTop: "50px",
          gap: {
            xs: 2,
            sm: 3,
            md: 2.5,
            lg: 4,
            xl: 5,
          },
          backgroundColor: "#E5E4E2",
        }}
      >
        <a href="#">
          <img
            src={logo}
            style={{
              width: "100px",
              height: "100px",
              borderRadius: "100px",
              objectFit: "cover",
            }}
          />
          <Typography>Klassy Kicks</Typography>
        </a>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <Typography variant="h4" component="h1">
            Contact Us On:
          </Typography>
          <a href="tel:+254 740 914252" target="blank">
            <span
              style={{
                fontSize: "20px",
                fontWeight: "bold",
                color: "black",
              }}
            >
              Call Us: <IoCall fontSize="20px" color="black" />
              +254 740 914252
            </span>
          </a>
          <a
            href="https://api.whatsapp.com/message/3PRITJ7VXUR5E1?autoload=1&app_absent=0"
            target="blank"
          >
            <span
              style={{
                fontSize: "20px",
                fontWeight: "bold",
                color: "green",
                marginRight: "5px",
              }}
            >
              WhatsApp
            </span>
            <FaWhatsapp color="green" fontSize={20} />
          </a>
          <a
            href="https://www.instagram.com/klassy_kicks56/?hl=en"
            target="blank"
          >
            <span
              style={{
                fontSize: "20px",
                fontWeight: "bold",
                color: "#FF69B4",
                marginRight: "5px",
              }}
            >
              Instagram
            </span>
            <FaInstagramSquare color="#FF69B4" fontSize={20} />
          </a>
          <a href="#">
            <span
              style={{
                fontSize: "20px",
                fontWeight: "bold",
                color: "blue",
                marginRight: "5px",
              }}
            >
              Facebook
            </span>
            <FaFacebook color="blue" fontSize={20} />
          </a>
        </Box>
      </Box>
    </Stack>
  );
}

export default Footer;
