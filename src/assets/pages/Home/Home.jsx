import React from 'react'
import { Container, Typography } from '@mui/material'
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Categories from '../../../components/categories/Categories';
import Products from '../../../components/products/Products';
import {Alert} from '@mui/material';
import { useAuthStore } from '../../../store/useAuthStore';
import { useState, useEffect } from "react";
import HeroSection from '../../../components/Home/HeroSection/HeroSection';
import FeatureSection from '../../../components/Home/FeatureSection/FeatureSection';
import ReviewsSection from '../../../components/Home/Reviews/ReviewsSection';
export default function Home() {
   const [showAlert, setShowAlert] = useState(true);
  const Token = useAuthStore((state)=>state.token)
   useEffect(() => {
   setTimeout(() => setShowAlert(false), 3000); 
}, []);
  return (
     <Box sx={{bgcolor:'background.paper',display:'flex',flexDirection:'column',alignItems:'center',gap:{xs:6,md:12}}}>
      <HeroSection/>
      <Container sx={{display:'flex',flexDirection:'column',gap:{xs:3,md:12}}}>
      <FeatureSection/>
      <Categories />
      <Products/>
      <ReviewsSection/>
    </Container>
 
   </Box>
    
  )
}
