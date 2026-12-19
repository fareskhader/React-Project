import React, { useState } from "react";
import staticProduct from "../../../components/ProductDetails/staticProductSection/StaticProduct";
import { useParams } from "react-router";
import UseProductDetails from "../../../hooks/UseProductDetails";
import CircularProgress from "@mui/material/CircularProgress";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import { CardActionArea, CardMedia, IconButton } from "@mui/material";
import {
  TextField,
  Container,
  Box,
  Typography,
  Button,
  Divider,
  Alert,
  Chip,
  Rating,
} from "@mui/material";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import MainLayout from "../../../layouts/MainLayout";
import ReviewItem from "../../../components/review/ReviewItem";
import UseAddToCart from "../../../hooks/UseAddToCart";
import { useAuthStore } from "../../../store/useAuthStore";
import { useNavigate } from "react-router";
import { toast, Slide } from "react-toastify";
import AddReview from "../../../components/review/AddReview";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import StaticReviewsSection from "../../../components/Home/Reviews/staticReviewSection";
import StaticProduct from "../../../components/ProductDetails/staticProductSection/StaticProduct";
export default function ProductDetails() {
  const token = useAuthStore((state) => state.token);
  const { id } = useParams();
  const { mutate: addToCart, isPending: addToCartPending } = UseAddToCart();
  const { data, isPending, isError } = UseProductDetails(id);
  console.log("Product Details : ", data);

  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);

  const [mainImage, setMainImage] = useState(null);

  if (isPending) return <CircularProgress />;
  if (isError) return <Alert severity="error">faliled to load product</Alert>;
  const currentImg = mainImage ?? data.image;

  const inStock = data.quantity > 0;

  const handleAddToCart = () => {
    if (!token) {
      navigate("/login");
      return;
    }
    addToCart(
      { productId: data.id, count: quantity },
      {
        onSuccess: () => {
          toast.success("Added Successfully !", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "light",
            transition: Slide,
          });
        },
        onError: () => {
          toast.error("Error happened while adding ! ", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "light",
            transition: Slide,
          });
        },
      },
    );
  };

  return (
    <>
      <Container>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 4, py: 2}}>
          <Box
            sx={{
              height: "fit-content",
              alignItems: "center",
              display: "grid",
              gap: 2,
              gridTemplateColumns: {
                xs: "1fr",
                md: "1fr 1fr",
              },
            }}
          >
            <Card
              sx={{
                height: "auto",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 1,
              }}
            >
              <CardMedia
                sx={{ height: { xs: 250, md: 400 }, objectPosition: "top" }}
                component={"img"}
                image={currentImg}
              />
              <Box
                sx={{
                  display: { xs: "flex", md: "none" },
                  alignItems: "center",
                  gap: 2,
                  height: "100%",
                }}
              >
                {[data.image, ...(data.subImages ?? [])].map((img) => (
                  <Box
                    component="img"
                    sx={{
                      width: { xs: 40, md: 80 },
                      height: { xs: 40, md: 80 },
                      objectFit: "cover",
                      borderRadius: 1,
                      cursor: "pointer",
                      transition: "transform 0.2s ease, border-color 0.2s ease",
                      borderColor:
                        currentImg === img ? "primary.main" : "transparent",
                      transform:
                        currentImg === img ? "scale(1.15)" : "scale(1)",
                      "&:hover": { transform: "scale(1.1)" },
                    }}
                    src={img}
                    onClick={() => setMainImage(img)}
                    alt={"similar products"}
                  />
                ))}
              </Box>
            </Card>
            <Box
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: { xs: "center", md: "start" },
                gap: { xs: 1, md: 2 },
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Chip
                  label={data.brandName}
                  sx={{
                    bgcolor: "mintSoft.main",
                    color: "primary.main",
                    fontSize: 12,
                    fontWeight: 800,
                  }}
                ></Chip>

                <Box
                  sx={{
                    display: "flex",
                    gap: 1,
                    alignItems: "center",
                    borderRadius: 3,
                    px: "5px",
                    py: "1px",
                    bgcolor: inStock ? "mintSoft.main" : "error.main",
                  }}
                >
                  <FiberManualRecordIcon color="primary" sx={{ width: 15 }} />
                  <Typography
                    sx={{
                      fontSize: 12,
                      fontWeight: 800,
                      color: "primary.main",
                      py: "5px",
                    }}
                  >
                    {inStock ? "In Stock" : "Out Of Stock"}
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    fontSize: 12,
                    bgcolor: inStock ? "mintSoft.main" : "error.main",
                    borderRadius: 3,
                    p: 1,
                    fontWeight: 800,
                    color: "primary.main",
                    py: "5px",
                  }}
                >
                  {inStock
                    ? `Remaining : ${data.quantity - quantity}`
                    : "Out Of Stock"}
                </Typography>
              </Box>

              <Typography component="h1" variant="h4" sx={{ fontWeight: 800 }}>
                {data.name}
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Rating
                  value={data.rate}
                  readOnly
                  sx={{ display: "flex" }}
                ></Rating>
                <Typography sx={{ fontSize: 15, fontWeight: 800 }}>
                  {data.rate}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 15,
                    fontWeight: 800,
                    color: "text.secondary",
                  }}
                >
                  ({data.reviews.length} review)
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 800 }} color="primary">
                ${data.price}
              </Typography>

              <Typography
                sx={{
                  color: "text.secondary",
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                {data.description}
              </Typography>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    border: 1,
                    borderColor: "divider",
                    borderRadius: 2,
                    width: "fit-content",
                  }}
                >
                  <IconButton
                    onClick={() => setQuantity((quantity) => quantity - 1)}
                    disabled={quantity <= 1}
                  >
                    <RemoveIcon fontSize="small" />
                  </IconButton>
                  <Typography sx={{ px: 2 }}>{quantity}</Typography>
                  <IconButton
                    onClick={() => setQuantity((quantity) => quantity + 1)}
                    disabled={quantity >= data.quantity}
                  >
                    <AddIcon fontSize="small" />
                  </IconButton>
                </Box>
                <Button
                  variant="contained"
                  disabled={!inStock || addToCartPending}
                  onClick={handleAddToCart}
                >
                  Add To Cart
                </Button>
              </Box>
              <Box
                sx={{
                  display: { xs: "none", md: "flex" },
                  alignItems: "center",
                  gap: 2,
                  height: "100%",
                }}
              >
                {[data.image, ...(data.subImages ?? [])].map((img) => (
                  <Box
                    component="img"
                    sx={{
                      width: { xs: 40, md: 80 },
                      height: { xs: 40, md: 80 },
                      objectFit: "cover",
                      borderRadius: 1,
                      cursor: "pointer",
                      transition: "transform 0.2s ease, border-color 0.2s ease",
                      borderColor:
                        currentImg === img ? "primary.main" : "transparent",
                      transform:
                        currentImg === img ? "scale(1.15)" : "scale(1)",
                      "&:hover": { transform: "scale(1.1)" },
                    }}
                    src={img}
                    onClick={() => setMainImage(img)}
                    alt={"similar products"}
                  />
                ))}
              </Box>
            </Box>
          </Box>
          {data.reviews.length !== 0 && (
            <Box sx={{}}>
              {data.reviews.map((review) => {
                return <ReviewItem review={review} />;
              })}
            </Box>
          )}

          <AddReview productId={id} />

          <StaticReviewsSection />

          <StaticProduct />
        </Box>
      </Container>
    </>
  );
}
