import React from "react";
import UseCart from "../../../hooks/UseCart";
import { useAuthStore } from "../../../store/useAuthStore";
import {
  Alert,
  Box,
  Button,
  Card,
  CircularProgress,
  IconButton,
  Typography,
} from "@mui/material";
import { Link } from "react-router";
import CartItem from "./CartItem";
import CartSummary from "../../../components/cart/CartSummary";
import { toast } from "react-toastify";
import UseClearCart from "../../../hooks/UseClearCart";
import { useTranslation } from "react-i18next";

export default function Cart() {
  const token = useAuthStore((state) => state.token);
  const { isPending, data, isError } = UseCart();
  const { mutate: clearCart, isPending: isRemoving } = UseClearCart();
  const {t} = useTranslation();

   if (!token) {
    return (
      <Box sx={{ textAlign: "center", py: 10 }}>
        <Typography sx={{color: "error.main"}} variant="h4">{t('nav.pleaselogin')}</Typography>
        <Button component={Link} to="/login">
          {t('nav.login')}
        </Button>
      </Box>
    );
  }

  if (isPending) {
    return <CircularProgress />;
  }
  if (isError) {
    return <Alert severity="error">failed to load cart items</Alert>;
  }

 

  if (data.items.length == 0) {
    return (
      <Box>
        <Typography>your Cart Is Empty .</Typography>
      </Box>
    );
  }
  console.log("Items Length:", data.items.length);

  return (
    <>
      <Button
        variant="contained"
        color="error"
        onClick={() =>
          clearCart(undefined, {
            onSuccess: () => toast.success("Cart Cleared"),
            onError: () => toast.error("Failed to clear cart"),
          })
        }
        disabled={isRemoving}
      >
         {isRemoving ? <CircularProgress size={24} /> : "Clear Cart"}

      </Button>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" },
          gap: 4,
        }}
      >
        {console.log(data)}
        <Box sx={{ color: "black" }}>
          {data.items.map((item) => (
            <CartItem item={item} />
          ))}
        </Box>
        <Box sx={{ bgcolor: "green" }}>
          <CartSummary total={data.cartTotal} />
        </Box>
        
      </Box>

    </>
  );
}
