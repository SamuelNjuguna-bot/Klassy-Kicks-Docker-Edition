import { Typography, Box } from "@mui/material";
import { useParams } from "react-router-dom";
import useSearchStore from "../../data/searchStore";
import Logo from "../logo";
import Searchbar from "../searchbar";
import Footer from "../footer";
import { useNavigate } from "react-router-dom";
function SearchIcon() {
  const navigate = useNavigate();
  const data = useSearchStore((state) => {
    return state.searchItem;
  });
  function HandleAddToCart({ productId }) {
    navigate(`/productdescription/${productId}`);
  }

  return (
    <Box>
      <Logo />
      <Searchbar />
      <section className="card">
        {data &&
          data.map((data) => {
            return (
              <div className="main" key={data.id}>
                <div className="imageWrapper">
                  <a href="#">
                    <img src={data.image} alt="product-image" />
                  </a>
                </div>
                <div className="description-details">
                  <p className="product-name">{data.productName}</p>
                  <p className="description">{data.description}</p>
                </div>
                <div className="purchase">
                  <p className="purchase-price">Ksh.{data.price}</p>

                  <button
                    className="purchase-button"
                    onClick={(e) => {
                      e.preventDefault;
                      HandleAddToCart({
                        productId: data.id,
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

export default SearchIcon;
