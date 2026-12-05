import React, { useState } from "react";
import UseCart from "../../../hooks/UseCart";
import {
  Alert,
  Box,
  Button,
  Card,
  CircularProgress,
  Container,
  FormControl,
  FormControlLabel,
  FormLabel,
  Paper,
  Radio,
  RadioGroup,
  Typography,
} from "@mui/material";
import CartItem from "../cart/CartItem";
import CartSummary from "../../../components/cart/CartSummary";
import { Link } from "react-router";
import UseClearCart from "../../../hooks/UseClearCart";
import UseCheckOut from "../../../hooks/UseCheckOut";
import { toast } from "react-toastify";

export default function Checkout() {
    const { mutate: clearCart } = UseClearCart(); 

  const { data, isPending, isError } = UseCart();
  const [paymentMethod, setPaymentMethod] = useState("Visa");
 const {mutate: checkout, isPending: isCheckingOut }=UseCheckOut();   
 
 const handleCheckout = () => {
    checkout(paymentMethod,{
        onSuccess: (data) =>  {
      if (paymentMethod === "Visa") {
        if (data.success && data.url) {
          window.location.href = data.url;
          toast.success("Redirecting to Visa payment page...");
        }
        return;
      }

      if (paymentMethod === "Cash" && data.success) {
        
        clearCart();
        toast.success("Order placed successfully!");
      }
    },
        onError: (error) => {
            console.error("Checkout failed:", error);
        }
    });
  }
  if (isPending) {
    return <CircularProgress />;
  }
  if (isError) {
    return <Alert severity="error">checkout failed</Alert>;
  }
  console.log("data : ", data);
  console.log("faressssssssss");
  return (
    <Box
   
      sx={{
        
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        py: 10,
       
      }}
    >
         <Container>
            {console.log(data.items)}

      <Typography variant="h4" sx={{ color: "inherit", mb: 2 }}>
        Checkout Page
      </Typography>
      <Box
        sx={{
            width: "100%",
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: " 1fr 1fr" },
          gap: 4,
        }}
      >
      
       
        <Box sx={{ bgcolor: "primary.main",color: "white", p: 2, borderRadius: 1,display: "flex", flexDirection: "column", gap: 2,order: { xs: 2, md: 1 } }}>
       <FormControl component="fieldset">
  <FormLabel component="legend" sx={{
  color: "white !important",
  textAlign: "center",
  mb: 2,
}}>
    Payment Method
  </FormLabel>
  <RadioGroup
    value={paymentMethod}
    onChange={(e) => setPaymentMethod(e.target.value)}
 
    name="radio-buttons-group"
  >
    <FormControlLabel value="Cash" control={<Radio   sx={{
          color: "white",
          "&.Mui-checked": {
            color: "white",
          },
        }} />} label="Cash on Delivery" />
    <FormControlLabel value="Visa" control={<Radio   sx={{
          color: "white",
          "&.Mui-checked": {
            color: "white",
          },
        }} />} label="Visa" />
  </RadioGroup>
</FormControl>
       <Button onClick={handleCheckout} sx={{ mt: 2 ,color:"black", bgcolor: "white","&:hover": { bgcolor: "lightgray" }  }} variant="contained">
        {isCheckingOut ? (
          <CircularProgress size={24} />
        ) : (
          "Place Order"
        ) }
       </Button>

        </Box>
          <Box sx={{ color: "black" ,display: "flex", flexDirection: "column", gap: 2 }}>
             <Box sx={{ bgcolor: "primary.main", p: 2, borderRadius: 1 ,display: "flex", justifyContent: "center", alignItems: "center" }}>
          <Typography variant="h5" sx={{ color: "white", mb: 2 }}>
            Order Summary
          </Typography>{" "}

        </Box>
        
          {data.items.map((item) => (
           <Box sx={{ mb: 2, p: 2, border: "1px solid black", borderRadius: 1 }}    >
           <Card sx={{ mb: 2, p: 2, borderRadius: 2 }}>
  <Typography variant="h6" sx={{ fontWeight: "bold", display: "flex", color: "primary", justifyContent: "center", alignItems: "center" }}>
    {item.productName}
  </Typography>

  <Box
    sx={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      mt: 1,
    }}
  > 
    <Typography variant="body2" color="text.secondary">
      Quantity: {item.count}
    </Typography>

    <Typography variant="body1" fontWeight="bold" color="primary">
      ${item.price}
    </Typography>
  </Box>
</Card>
           </Box>
          ))}
        </Box>
      </Box>
       </Container>
    </Box>
  );
}
