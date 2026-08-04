import {
  FormControl,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  Box,
  Card,
  Button,
  Alert,
} from "@mui/material";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import "./uploadProduct.css";
function UploadProduct() {
  const [productName, setProductName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState();
  const [productTitle, setProductTitle] = useState("");
  const [image, setImage] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [category, setCategory] = useState("");
  const [gender, setGender] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const navigate = useNavigate();

  const { isPending, mutate } = useMutation({
    mutationKey: ["product_upload"],
    mutationFn: async (imageUrl) => {
      const response = await axios.post(
        "https://kicks-backend-production.vercel.app/uploadproduct",
        {
          productTitle,
          productName,
          image: imageUrl,
          description,
          gender,
          category,
          price,
        },
      );
      const data = response.data.uploaded;
      return data;
    },
    onSuccess: (data) => {
      toast("Success", {
        position: "top-center",
        type: "success",
      });
      if (data.productTitle === "shoe") {
        navigate("/viewproducts");
      } else if (data.productTitle === "jacket") {
        navigate("/jackets");
      } else {
        navigate("/shirts");
      }
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        toast(error.response.data.message, {
          position: "top-center",
          type: "error",
        });
      } else {
        toast("Server Error, please try again", {
          position: "top-center",
          type: "error",
        });
      }
    },
  });
  const { isFetching } = useQuery({
    queryKey: ["image upload"],
    queryFn: async () => {
      const formData = new FormData();
      formData.append("file", image);
      formData.append("upload_preset", "kicksimages");
      const response = await axios.post(
        "https://api.cloudinary.com/v1_1/samuel-njuguna-dev/image/upload",
        formData,
      );
      const imageUrl = response.data.url;
      setImageUrl(imageUrl);
      return imageUrl;
    },
    enabled: isOpen,
    onSuccess: (imageUrl) => {
      mutate(imageUrl);
      setIsOpen(false);
    },
    onError: () => {
      setIsOpen(false);
      toast("Please Check Your Internet Connection", {
        position: "top-center",
        type: "error",
      });
    },
  });

  async function handleProductUpload() {
    if (
      !productName |
      !description |
      !price |
      !productTitle |
      !image |
      !gender |
      !category
    ) {
      toast("All Fields are required", {
        position: "top-center",
        type: "error",
      });
      return;
    } else {
      setIsOpen(true);
    }
  }

  return (
    <Stack
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="900px"
    >
      <Typography variant="h3" component="h1">
        Admin Page
      </Typography>
      <Typography textAlign="center" variant="h3" component="h1">
        Add Product
      </Typography>
      <Card
        sx={{
          minHeight: "700px",
          width: {
            xs: "280px",
            sm: "300px",
            md: "600px",
          },
        }}
      >
        {toast && <ToastContainer>{toast}</ToastContainer>}
        <Box margin="10px">
          <Typography>Select product to upload below</Typography>
          <FormControl sx={{ marginTop: "10px" }} fullWidth>
            <select
              value={productTitle}
              onChange={(e) => {
                setProductTitle(e.target.value);
              }}
            >
              <option value="">Product Type For Upload</option>
              <option value="shoe"> Shoe</option>
              <option value="jacket"> Jacket</option>
              <option value="shirt"> Shirt</option>
            </select>
          </FormControl>
          <Typography marginTop="15px">
            Upload product from your gadget
          </Typography>
          <TextField
            type="file"
            onChange={(e) => {
              setImage(e.target.files[0]);
            }}
            fullWidth
          >
            Upload Product Title
          </TextField>

          <TextField
            label="Product Name"
            placeholder="eg AirMax"
            fullWidth
            sx={{ marginY: "10px" }}
            onChange={(e) => {
              setProductName(e.target.value);
            }}
            value={productName}
          >
            Product Name
          </TextField>
          <Typography>{productTitle} category</Typography>
          {productTitle && productTitle === "shoe" ? (
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
              }}
            >
              <option value="">Category Select</option>
              <option value="sneaker">Sneaker</option>
              <option value="official">Official</option>
              <option value="boot">Boot</option>
              <option value="sport">Sport</option>
              <option value="flip-flop">Flip Flops</option>
              <option value="customized">Customized</option>
            </select>
          ) : productTitle === "jacket" ? (
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
              }}
            >
              <option value="">Category Select</option>

              <option value="puff">Puff</option>
              <option value="Official">Official</option>
              <option value="Hoodie">Hoodie</option>
              <option value="Trench">Trench</option>
              <option value="Starter">Starter</option>
              <option value="Denim">Denim</option>
              <option value="sweater">Sweater</option>
            </select>
          ) : (
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
              }}
            >
              <option value="">Category Select</option>
              <option value="official">Official</option>
              <option value="t-shirt">T-shirt</option>
              <option value="denim">Denim</option>
              <option value="polo">Polo</option>
              <option value="baseball"></option>
            </select>
          )}
          <Typography marginTop="15px">Add Product Available Colors</Typography>
          <input
            placeholder="Color: Disclaimer ‼️ add comma after every color added 💥"
            style={{ width: "100%", height: "50px", fontSize: "20px" }}
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
            }}
          />
          <Typography>Gender</Typography>
          <select
            value={gender}
            onChange={(e) => {
              setGender(e.target.value);
            }}
          >
            <option value="">Gender Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="unisex">Unisex</option>
          </select>
          <Typography sx={{ width: "100%", marginY: "10px" }}>Price</Typography>
          <TextField
            label="price"
            type="number"
            fullWidth
            value={price}
            onChange={(e) => {
              setPrice(e.target.value);
            }}
          >
            Price
          </TextField>
          <Button
            fullWidth
            sx={{ bgcolor: "#FF1493", marginY: "10px", color: "white" }}
            onClick={handleProductUpload}
            disabled={isPending | isFetching}
          >
            Upload Product
          </Button>
        </Box>
      </Card>
    </Stack>
  );
}

export default UploadProduct;
