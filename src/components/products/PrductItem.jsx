import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import React from 'react'
import Card from "@mui/material/Card";
import CardContent from '@mui/material/CardContent';
import { Box, Button, CardActionArea, CardActions, Chip, Slide } from '@mui/material';
import { Link, useNavigate, useParams } from "react-router";
 
import {
 
  Typography,
  Rating,
  CardMedia
 
} from "@mui/material";
import UseAddToCart from '../../hooks/UseAddToCart';
import { useAuthStore } from '../../store/useAuthStore';
import { toast } from 'react-toastify';
function PrductItem({product}) {
      const token = useAuthStore((state)=>state.token)
    
    const {mutate:addToCart,isPending:addToCartPending} = UseAddToCart()

    const navigate = useNavigate();
  

       const handleAddToCart = ()=>{
        if(!token){
            navigate('/login');
            return;
        }
        addToCart(product.id,{
           onSuccess: () => toast.success("Added to cart!"),
    onError: () => toast.error("Failed to add to cart"),
        })
    }

  
  return (
    <>
   <Card
      variant="outlined"
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 2,
      }}
      
    >
      
      <CardActionArea
      component={Link}
      to={`/productDetails/${product.id}`}
        sx={{ flexGrow: 1, display: "flex", flexDirection: "column",justifyContent:'center', alignItems: "stretch" }}
      >
        <Box sx={{ position: "relative", bgcolor: "slateSoft.main" }}>
          <CardMedia
            component="img"
            image={product.image}
            alt={product.name}
            sx={{ height: 250, objectFit: "cover" }}
          />
          {product.price < 300 && (
            <Chip
              label='New Product'
              size="small"
              sx={{
                borderRadius:1,
                position: "absolute",
                top: 12,
                left: 12,
                bgcolor: "primary.main",
                color: "primary.contrastText",
                fontWeight: 500,
              }}
            />
          )}
        </Box>
          
        <CardContent sx={{  pb: 1, }}>
                  <Typography variant="overline" sx={{color:'primary.main',fontWeight:800}}>{product.brandName}</Typography>
          <Typography variant="h6" sx={{height:'30px',display:'flex',alignItems:'center', fontWeight: 800,py:2 }}>
            {product.name}
          </Typography>

          <Box sx={{ display: "flex" }}>
            <Rating value={product.rate} precision={0.1} size="small" readOnly />
           
          </Box>

          <Typography variant="h6" sx={{ fontWeight: 800 }}>
            ${product.price}
          </Typography>

        </CardContent>
      </CardActionArea>

      <CardActions sx={{ px: 2, pb: 2, pt: 0.5 }}>
        <Button
          fullWidth
          variant="contained"
          startIcon={<ShoppingCartIcon />}
          sx={{ borderRadius: 1, textTransform: "none", fontWeight: 600 }}
          onClick={handleAddToCart}
        >
          Add to Cart
        </Button>
      </CardActions>
    </Card>
    </>
  )
}

export default PrductItem