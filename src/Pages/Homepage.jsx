import "./Homepage.css";
import { Box, Button, Stack, Typography, Grid, Card } from "@mui/material";
import Header from "../components/header";
import Footer from "../components/footer";
import heroVideo from "../assets/Hero/heroVideo.mp4";
import aboutBg from "../assets/About/about-us.jpg";
import TestimonyData from "../data/testimonial";
import { MdFormatQuote } from "react-icons/md";
import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Homepage() {
  const navigate = useNavigate();
  return (
    <Stack>
      <Grid>
        <Header />
        <div className="hero-main">
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginX: "20px",
              height: "600px",
              width: "100%",
            }}
          >
            <video
              src={heroVideo}
              autoPlay
              muted
              loop
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              height: "100%",
              width: "100%",
              backgroundColor: " rgba(0,0,0,.7)",
            }}
          ></div>
          <h1 className="hero-headline">Klassy Kicks</h1>
          <h2 className="hero-tagline">Your Trusted Quality Shoe Dealer</h2>

          <Button
            variant="contained"
            sx={{
              position: "absolute",
              left: "40%",
              bottom: "5%",
            }}
            onClick={(e) => {
              e.preventDefault();
              navigate("/viewproducts");
            }}
          >
            Explore More
          </Button>
        </div>
      </Grid>
      <Card
        sx={{
          marginX: "20px",
          marginTop: "20px",
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
          height: "400px",
          position: "relative",
          backgroundImage: `url('${aboutBg}')`,
          backgroundColor: `rgba(0,0,0,0.9)`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "100%",
        }}
      >
        <Typography
          variant="h3"
          component="h1"
          sx={{
            color: "#FF1493",
          }}
        >
          About Us
        </Typography>
        <Typography marginTop="50px" variant="h4" component="h1" color="white">
          At Klassy Kicks We Dedicate Our Services In
        </Typography>
        <div className="li">
          <p>Selling Quality Shoes</p>
          <p>Making Our Prices Affordable</p>
          <p>Deliver Our Products Faster</p>
          <p>Value Customer Feedback</p>
        </div>
      </Card>

      <Card
        sx={{
          display: "flex",
          justifyContent: "space-evenly",
          margin: "20px",
          flexWrap: "wrap",
        }}
      >
        <StatsCount count="Over 1000" description="Shoes Sold" />
        <StatsCount count="Over 1500" description="Jackets Sold" />
        <StatsCount count="Over 2000" description="Shirts Sold" />
      </Card>
      <Typography
        variant="h3"
        component="h1"
        textAlign="center"
        color="#FF1493"
      >
        Testimonials
      </Typography>
      <Grid
        gap={2}
        display="flex"
        justifyContent="center"
        size={{ xs: 1, sm: 3, md: 6, lg: 9, xl: 12 }}
        margin="20px"
        container
      >
        {TestimonyData.map((customer) => {
          return (
            <Testimonials
              key={customer.id}
              name={customer.name}
              profile={customer.profile}
              description={customer.description}
              rating={customer.rating}
            />
          );
        })}
      </Grid>
      <Footer />
    </Stack>
  );
}
export default Homepage;

function StatsCount({ count, description }) {
  return (
    <Box marginX="10px">
      <Typography variant="h4" component="h1">
        {count}
      </Typography>
      <Typography variant="h5" component="h1">
        {description}
      </Typography>
    </Box>
  );
}

function Testimonials({ profile, name, description, rating }) {
  return (
    <Card
      sx={{
        display: "flex",
        justifyContent: "center",
        width: {
          xs: 250,
          sm: 300,
          md: 350,
          lg: 400,
          xl: 400,
        },
        gap: "10px",
        alignItems: "center",
        flexWrap: {
          xs: "wrap",
          sm: "nowrap",
          md: "nowrap",
          lg: "nowrap",
          xl: "nowrap",
        },
      }}
    >
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        flexDirection="column"
      >
        <img
          src={profile}
          style={{
            borderRadius: "100px",
            width: "100px",
            height: "100px",
            objectFit: "cover",
          }}
        ></img>
        <Typography>{name}</Typography>
      </Box>
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        flexDirection="column"
      >
        <Typography width="50%" fontWeight="bold">
          <MdFormatQuote color="#FF1493" />
          {description}
          <MdFormatQuote color="#FF1493" />
        </Typography>
        <Typography>
          {[...Array(rating)].map((_, i) => (
            <FaStar key={i} color="yellow" fontSize="20px" />
          ))}
        </Typography>
      </Box>
    </Card>
  );
}
