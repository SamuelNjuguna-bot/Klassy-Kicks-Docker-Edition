import { Box, Typography, Stack } from "@mui/material";
import axios from "axios";
import { useEffect } from "react";
import Logo from "../logo";
import Searchbar from "../searchbar";
import Footer from "../footer";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Women() {
  const navigate = useNavigate();
  useEffect(() => {
    fetchWomenShoes();
  }, []);
  const [shoe, setShoe] = useState([]);

  async function fetchWomenShoes() {
    const response = await axios.get(
      "https://kicks-backend-production.vercel.app/women",
    );
    setShoe(response.data.shoe);
  }
  function HandleAddToCart({ productId }) {
    navigate(`/productdescription/${productId}`);
  }
  return (
    <Box>
      <Logo />
      <Searchbar />
      <section className="card">
        {shoe &&
          shoe.map((shoe) => {
            return (
              <div className="main" key={shoe.id}>
                <div className="imageWrapper">
                  <a href="#">
                    <img src={shoe.image} alt="product-image" />
                  </a>
                </div>
                <div className="description-details">
                  <p className="product-name">{shoe.productName}</p>
                  <p className="description">{shoe.description}</p>
                </div>
                <div className="purchase">
                  <p className="purchase-price">Ksh.{shoe.price}</p>
                  <button
                    className="purchase-button"
                    onClick={(e) => {
                      e.preventDefault;
                      HandleAddToCart({
                        productId: shoe.id,
                      });
                    }}
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            );
          })}
      </section>

      <Footer></Footer>
    </Box>
  );
}

export default Women;
