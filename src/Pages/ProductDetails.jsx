import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import Logo from "../components/logo";
import Footer from "../components/footer";
import "./productDetails.css";
import { toast, ToastContainer } from "react-toastify";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { HalfCircleSpinner } from "react-epic-spinners";
import createUser from "../userStore/userStore";
function ProductDescription() {
  const createId = createUser((state) => {
    return state.setUserId;
  });
  const [product, setProduct] = useState([]);
  const [size, setSize] = useState(" ");
  const [total, setTotal] = useState();
  const [payload, setPayload] = useState();
  const [isOpen, setIsOpen] = useState(false);
  const [colorSplit, setColorSplit] = useState(null);
  const [color, setColor] = useState(null);
  const params = useParams();

  const firstRender = useRef(true);

  const navigate = useNavigate();

  const token = createUser((state) => {
    return state.user;
  });

  const { id } = params;
  useQuery({
    queryKey: ["Cart Upload"],
    queryFn: async () => {
      const res = await axios.get(
        `https://kicks-backend-production.vercel.app/productdetails/${id}`,
      );
      return res;
    },
    onSuccess: (res) => {
      res.data.productDetails.map((color) => {
        return setColorSplit(color.description.split(","));
      });
      setProduct(res.data.productDetails);
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const serverError = error.response.data.message;
        toast(serverError, {
          position: "top-center",
          type: "error",
        });
      } else {
        toast("An Error Occured Server Error !! try to refresh your page", {
          position: "top-center",
          type: "error",
        });
      }
    },
  });

  const { mutate } = useMutation({
    mutationKey: ["mycart_product"],
    mutationFn: async () => {
      const response = await axios.post(
        "https://kicks-backend-production.vercel.app/mycartproduct",
        payload,
      );
      const data = response.data;
      createId(data.userId);
      return data;
    },
    onSuccess: (data) => {
      setIsOpen(false);
      navigate(`/mycart/${data.userId}/${data.Total}`);
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        setServerError(error.response.data.message);
      } else {
        setServerError("Mmmmmmmmmmh  something went wrong !!!");
      }
    },
  });
  async function handleAddToCart(prodId) {
    if (!size || !total || prodId === 0 || color === null) {
      toast("Please add all the fields ‼️", {
        position: "top-center",
        type: "error",
      });
      return;
    } else {
      const Size = size;
      const Total = Number(total);

      const payload = {
        Size,
        Total,
        prodId,
        color,
        token,
      };
      setPayload(payload);
      mutate();
    }
  }
  function handlecoloradd(c) {
    setColor(c);
  }

  return (
    <>
      <Logo />
      {toast && <ToastContainer autoClose={8000} />}
      {product &&
        product.map((p) => {
          return (
            <div key={p.id} className="products_main_div">
              <div className="prodDetailsCardMain">
                <div className="prodimage">
                  <div className="prodImg-Image">
                    <img
                      alt={p.productName}
                      src={p.image}
                      className="prodImg-Image-img"
                    ></img>
                  </div>
                  <div className="ShoeName">{p.productName}</div>
                </div>
                <div className="otherProductDetails">
                  <div className="productDetailsdiv"></div>
                  <div className="customerChoicedetails">
                    {p.productTitle === "shoe" ? (
                      <>
                        <p>
                          Please enter Your Preffered shoe size and quantity
                        </p>
                        <input
                          className="size"
                          placeholder="Shoe size"
                          onChange={(e) => {
                            e.preventDefault;
                            setSize(e.target.value);
                          }}
                        />
                        <input
                          placeholder="Quantity"
                          onChange={(e) => {
                            e.preventDefault;
                            setTotal(e.target.value);
                          }}
                        />
                      </>
                    ) : p.productTitle === "jacket" ? (
                      <div className="product-details-input">
                        <p>
                          Please Select Your Preffered Jacket size and quantity
                        </p>
                        <select
                          value={size}
                          onChange={(e) => {
                            e.preventDefault;
                            setSize(e.target.value);
                          }}
                        >
                          <option value="">Select Size</option>
                          <option value="small">Small</option>
                          <option value="medium">Medium</option>
                          <option value="large">Large</option>
                          <option value="x-large">X-tra Large</option>
                        </select>

                        <input
                          className="Quantity"
                          placeholder="Quantity"
                          onChange={(e) => {
                            e.preventDefault;
                            setTotal(e.target.value);
                          }}
                        />
                      </div>
                    ) : (
                      <div className="product-details-input">
                        <p>
                          Please enter Your Preffered Shirt size and quantity
                        </p>
                        <select
                          value={size}
                          onChange={(e) => {
                            e.preventDefault;
                            setSize(e.target.value);
                          }}
                        >
                          <option value="">Select Size</option>
                          <option value="small">Small</option>
                          <option value="medium">Medium</option>
                          <option value="large">Large</option>
                          <option value="x-large">X-tra Large</option>
                        </select>
                        <input
                          className="Quantity"
                          placeholder="Quantity"
                          onChange={(e) => {
                            e.preventDefault;
                            setTotal(e.target.value);
                          }}
                        />
                      </div>
                    )}
                  </div>
                  <p className="color-add-header">
                    Please choose your preferred color
                  </p>
                  <div className="color-div">
                    {colorSplit &&
                      colorSplit.map((c, i) => {
                        return (
                          <button
                            className="color-btn"
                            key={i + 1}
                            onClick={(e) => {
                              e.preventDefault;
                              handlecoloradd(c);
                            }}
                          >
                            {c}
                          </button>
                        );
                      })}
                  </div>

                  <div className="price">Ksh💸{p.price}</div>
                  <button
                    className="productsBtn"
                    onClick={(e) => {
                      e.preventDefault;
                      handleAddToCart(p.id);
                    }}
                  >
                    Add To Cart
                  </button>
                  <div className="loader">
                    {isOpen && <HalfCircleSpinner color="#ff00c3" />}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

      <Footer />
    </>
  );
}

export default ProductDescription;
