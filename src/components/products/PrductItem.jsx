import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import React from 'react'
import Card from "@mui/material/Card";
import CardContent from '@mui/material/CardContent';
import { Box, Button, CardActionArea, CardActions, Chip } from '@mui/material';
import { Link } from "react-router";
 
import {
 
  Typography,
  Rating,
  CardMedia
 
} from "@mui/material";
function PrductItem({product}) {
  return (
    <>
   <Card
      variant="outlined"
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 3,
      }}
    >
      
      <CardActionArea
        sx={{ flexGrow: 1, display: "flex", flexDirection: "column", alignItems: "stretch" }}
      >
        <Box sx={{ position: "relative", bgcolor: "slateSoft.main" }}>
          <CardMedia
            component="img"
            image={product.image}
            alt={product.title}
            sx={{ height: 220, objectFit: "cover" }}
          />
          {product.badge && (
            <Chip
              label={product.badge}
              size="small"
              sx={{
                position: "absolute",
                top: 12,
                left: 12,
                bgcolor: "primary.main",
                color: "primary.contrastText",
                fontWeight: 600,
              }}
            />
          )}
        </Box>
          
        <CardContent sx={{ flexGrow: 1, pb: 1 }}>
                  <Typography variant="overline" sx={{color:'primary.main',fontWeight:800}}>{product.brandName}</Typography>
          <Typography variant="h6" sx={{height:'30px',display:'flex',alignItems:'center', fontWeight: 800,py:3 }}>
            {product.name}
          </Typography>

          <Typography
            component="h3"
            variant="subtitle1"
            sx={{ fontWeight: 700, lineHeight: 1.3, mb: 1 }}
          >
            {product.title}
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, mb: 1 }}>
            <Rating value={product.rating} precision={0.1} size="small" readOnly />
           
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
          
        >
          Add to Cart
        </Button>
      </CardActions>
    </Card>
    </>
  )
}

export default PrductItem