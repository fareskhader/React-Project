import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import { alpha, Box, CardMedia, Chip, Typography } from "@mui/material";
import { Link } from "react-router";
export default function CategoryItem({ category }) {
  return (
    <>
      <Card
        component={Link}
        to={`Products/category/${category.id}`}
        sx={{ textDecoration: "none", color: "inherit" ,
           transition: "transform 0.2s ease, color 0.2s ease",
  "&:hover": {
    transform: "scale(1.1)",
    color: "primary.main",
  },
          borderRadius: 3,
    boxShadow: (theme) =>
      `0 10px 24px -12px ${alpha(theme.palette.common.black, 0.22)}`,
        }}
      >
    <CardContent sx={{ p: 1.5, display: "flex", flexDirection: "column" }}>
  <Box sx={{ height: 200, width: "100%", borderRadius: 2,
    display: "grid", placeItems: "center", overflow: "hidden" }}>
    <CardMedia component="img" image={category.image} alt={category.name}
      sx={{ maxHeight: 160, width: "auto", objectFit: "contain", transition: "0.25s" }} />
  </Box>
  <Box sx={{ pt: 2, px: 0.5, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{category.name}</Typography>
    <Chip size="small" label={`Id : ${category.id}`} sx={{ bgcolor: "mintSoft.main", color: "primary.main", fontWeight: 600 }} />
  </Box>
</CardContent>
      </Card>
    </>
  );
}
