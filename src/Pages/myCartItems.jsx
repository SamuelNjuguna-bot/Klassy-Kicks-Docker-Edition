import {
  Typography,
  Box,
  DialogContent,
  DialogTitle,
  Dialog,
  Button,
  Input,
  Card,
  CardContent,
  List,
  stepButtonClasses,
} from "@mui/material";
import Logo from "../components/logo";
import "./myCartItems.css";
import axios, { isAxiosError } from "axios";
import { useParams } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import Footer from "../components/footer";
import createUser from "../userStore/userStore";
import { useNavigate } from "react-router-dom";
import phoneNumber from "../userStore/phoneNumberStore";

import "./AllProducts.css";
function myCartItems() {
  const navigate = useNavigate();
  const setPhon = phoneNumber((state) => {
    return state.setPhoneNumber;
  });

  const logOutUser = createUser((state) => {
    return state.removeUserId;
  });
  const logOut = createUser((state) => {
    return state.removeUser;
  });
  const params = useParams();
  const { id } = params;
  const [viewPurchasedProdDialog, setViewPurchasedProdDialog] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const [cartId, setCartId] = useState("");
  const [isOpenDeleteApi, setDeleteApi] = useState(false);
  const [isOpenMpesa, setIsOpenMpesa] = useState(false);
  const [length, setLength] = useState();
  const [dialogueOpen, setDialogueOpen] = useState(false);
  const [phonenumber, setPhoneNumber] = useState(Number);
  const [product_Name, setProduct_Name] = useState();
  const [price, setPrice] = useState();
  const [location, setLocation] = useState();
  const [payload, setPayload] = useState({});
  const [itemId, setItemId] = useState("");
  const [success, setSuccess] = useState(false);
  const [viewPurchasedProducts, setViewPurchasedProducts] = useState(false);
  const [MerchantID, setMerchantRequestID] = useState("");
  const [checkPaymentStatus, setCheckPaymentStatus] = useState(false);
  const [completedTransaction, setCompletedTransaction] = useState("");
  const [statusDialogue, setStatusDialogue] = useState(false);
  const [mpesaPayment, setMpesaPayment] = useState(false);

  function handleLogut() {
    logOut();
    logOutUser();
    navigate("/");
  }

  function handleLipaNaMpesa(price, productName, itemId) {
    setItemId(itemId);
    setPrice(price);
    setProduct_Name(productName);
    setDialogueOpen(true);
  }

  // Stk Push UseQuery

  useQuery({
    queryKey: ["Mpesa"],
    queryFn: async () => {
      if (payload) {
        const response = await axios.post(
          "https://kicks-backend-production.vercel.app/lipanampesa",
          payload,
        );
        const merchantId = response.data.data;
        setMerchantRequestID(merchantId);
        return response;
      }
      setIsOpenMpesa(false);
      return response;
    },
    onSuccess: () => {
      setTimeout(() => {
        setMpesaPayment(true);
      }, 20000);
      toast("Kindly wait as we process your request ....", {
        position: "top-center",
        autoClose: 20000,
      });
    },
    onError: (e) => {
      setIsOpenMpesa(false);
      if (axios.isAxiosError(e)) {
        toast(e.response.data.message, {
          position: "top-center",
          type: "error",
        });
      } else {
        toast("Something Went wrong try again later", {
          position: "top-center",
          type: "error",
        });
      }
    },
    enabled: isOpenMpesa,
  });

  // Handles stk Push
  async function handleStkPush() {
    if (!phonenumber | !location) {
      toast("Please add a phone number", {
        position: "top-center",
        type: "error",
      });
      return;
    }
    const Phon = phonenumber.substring(1);
    const phone = "254".concat(Phon);
    setPhon(phone);
    setPhon(phone);
    const payload = {
      phone,
      product_Name,
      price,
      location,
      itemId,
    };
    setPayload(payload);
    if (payload) {
      toast("You will recieve an mpesa prompt shortly",{
        position:"top-center",
      })
      setIsOpenMpesa(true);
    }
    setDialogueOpen(false);
  }

  // // Checks Payment Status
  useQuery({
    queryKey: ["checkstatus"],
    queryFn: async () => {
      setIsOpenMpesa(false);
      const pollUrl = `https://kicks-backend-production.vercel.app/checkpaymentstatus`;
      const paayload = { MerchantID };
      if (MerchantID) {
        const Req = await axios({
          method: "post",
          url: pollUrl,
          data: paayload,
        });
        const completedTransaction = Req.data;
        setCompletedTransaction(completedTransaction);
        const data = Req.data;
        return data;
      }
      return data;
    },
    onSuccess: (data) => {
      setMpesaPayment(false);
      const transactionString = data[0].TransactionString;
      if (transactionString) {
        setTimeout(() => {
          setStatusDialogue(true);
        }, 1000);
        toast(
          `Transaction ${transactionString} has been completed.Thank you for choosing Klassy Klassy Kicks 😊`,
          {
            type: "success",
            position: "top-center",
          },
        );
      }
    },
    onError: (error) => {
      setMpesaPayment(false);
      if (axios.isAxiosError(error)) {
        toast(error.response.data.message, {
          position: "top-center",
          type: "error",
        });
      } else {
        toast("An Error Occured While Processing your payment", {
          position: "top-center",
          type: "error",
        });
      }
    },
    enabled: mpesaPayment,
  });

  // Deletes Cart Item

  const { isFetching } = useQuery({
    queryKey: ["deleteCart"],
    queryFn: async () => {
      const res = await axios.delete(
        `https://kicks-backend-production.vercel.app/removecartitem/${cartId}`,
      );
      const deletedCart = res.data;
      return deletedCart;
    },
    onSuccess: () => {
      window.location.reload(false);
      toast("Cart Item Removed Succesfuly", {
        position: "top-center",
        type: "success",
      });
      setDeleteApi(false);
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const serverError = error.response.data.message;
        toast(serverError, {
          position: "top-center",
          type: "error",
        });
        setDeleteApi(false);
      } else {
        toast("Internal Server Error, please contact admin", {
          position: "top-center",
          type: "error",
        });
        setDeleteApi(false);
      }
    },
    enabled: isOpenDeleteApi,
  });
  function handleRemoveCart(id) {
    setCartId(id);
    setDeleteApi(true);
  }

  // Fetches Cart Details

  const { data } = useQuery({
    queryKey: ["fetchCart"],
    queryFn: async () => {
      const response = await axios.get(
        `https://kicks-backend-production.vercel.app/fetch_cart_details/${id}`,
      );
      const data = response.data;
      return data;
    },
    onSuccess: (data) => {
      const length = data.length;
      setLength(length);
      setIsOpen(false);
    },
    onError: (e) => {
      if (axios.isAxiosError(e)) {
        toast("An error ocurred while fetching the cart item", {
          position: "top-center",
          type: "error",
        });
        setIsOpen(false);
      } else {
        toast("An error ocurred while fetching the cart item", {
          position: "top-center",
          type: "error",
        });
        setIsOpen(false);
      }
    },
    enabled: isOpen,
  });

  function handleCloseStatusDialogue() {
    setStatusDialogue(false);
  }

  function handleFetchPurchasedProducts() {
    navigate("/viewpurchasedproducts");
  }
  return (
    <Box>
      <Logo />
      <Card className="purchasesNavbar">
        <Button
          sx={{ bgcolor: "#FF1493", color: "white" }}
          onClick={handleFetchPurchasedProducts}
        >
          Purchased Products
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
        <Button
          sx={{ bgcolor: "#ff074e", color: "white" }}
          onClick={handleLogut}
        >
          Log Out
        </Button>
      </Card>

      <Dialog
        open={statusDialogue}
        onClose={handleCloseStatusDialogue}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        sx={{
          "& .MuiDialog-container": {
            "& .MuiPaper-root": {
              width: "100%",
              maxWidth: "500px",
              height: "100%",
              maxHeight: "300px",
            },
          },
        }}
      >
        <DialogTitle>
          Your order was completed succcessfully,We will notify you once the
          package has arrived.Your order is as follows:
        </DialogTitle>

        <DialogContent>
          {completedTransaction &&
            completedTransaction.map((transactionItem) => {
              return (
                <div
                  key={transactionItem.acquiredId}
                  sx={{ display: "flex", flexDirection: "column" }}
                >
                  <Typography>Amount : {transactionItem.Amount}</Typography>
                  <Typography>Location : {transactionItem.Location}</Typography>
                  <Button
                    onClick={(e) => {
                      e.preventDefault;
                      handleFetchPurchasedProducts();
                    }}
                    variant="contained"
                  >
                    View More details
                  </Button>
                </div>
              );
            })}
        </DialogContent>
      </Dialog>
      <Dialog
        open={dialogueOpen}
        sx={{ display: "flex", justifyContent: "space-evenly" }}
        onClose={() => {
          setDialogueOpen(false);
        }}
      >
        <DialogTitle>Lipa Na Mpesa</DialogTitle>
        <DialogContent>
          <Typography>Delivery Location</Typography>
          <Input
            onChange={(e) => {
              setLocation(e.target.value);
            }}
            placeholder="Eg Ngong Rd."
          >
            Location
          </Input>
        </DialogContent>
        <DialogContent>
          <Typography>Enter your Phone Number</Typography>
          <input
            className="dialogueInput"
            onChange={(e) => {
              setPhoneNumber(e.target.value);
            }}
          ></input>
        </DialogContent>
        <DialogContent
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Button
            onClick={handleStkPush}
            style={{ backgroundColor: "green", color: "white" }}
          >
            Click To Pay
          </Button>
        </DialogContent>
      </Dialog>
      {toast && <ToastContainer autoClose={8000} />}
      <Typography variant="h3" textAlign={"center"}>
        My Cart Items
      </Typography>
      {length < 2 ? (
        data.map((element, index) => {
          return (
            <div key={index}>
              {element.map((cart) => {
                return (
                  <div className="mycart-products" key={cart.cartId}>
                    <div className="mycart-product-description">
                      <div className="mycart-product-description-image">
                        <img src={cart.pId.image} alt="product-image" />
                      </div>
                      <div className="mycart-product-description-excerpt">
                        <p className="mycart-product-description-excerpt-Header">
                          Product Details
                        </p>
                        <p className="mycart-product-description-excerpt-p">
                          {cart.pId.productName}
                        </p>
                        <p className="mycart-product-description-excerpt-p">
                          {cart.color}
                        </p>
                        <p className="mycart-product-description-excerpt-p">
                          {cart.pId.gender}
                        </p>
                        <p className="mycart-product-description-excerpt-p">
                          Size:{cart.size}
                        </p>
                        <p className="mycart-product-description-excerpt-p">
                          Order Amount: {cart.Quantity}
                        </p>
                      </div>
                    </div>
                    <div className="mycart-proceed-to-payment">
                      <button
                        className="mycart-proceed-to-payment-Mpesa-btn"
                        onClick={(e) => {
                          e.preventDefault;
                          handleLipaNaMpesa(
                            cart.total_Amount,
                            cart.pId.productName,
                            cart.productId,
                          );
                        }}
                      >
                        Lipa Na Mpesa
                      </button>
                      <p className="mycart-proceed-to-payment-price">
                        Total Ksh: {cart.total_Amount}
                      </p>
                      <button
                        className="mycart-proceed-to-payment-remove-item-btn"
                        onClick={(e) => {
                          e.preventDefault;
                          handleRemoveCart(cart.cartId);
                        }}
                      >
                        remove Item
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })
      ) : (
        <Typography textAlign={"center"} variant="h2">
          You dont have any Cart Item
        </Typography>
      )}
      <Footer />
    </Box>
  );
}

export default myCartItems;
