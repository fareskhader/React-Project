import React, { useEffect, useState } from 'react'
import axios from 'axios'
import CircularProgress from '@mui/material/CircularProgress';
import ReactDOM from 'react-dom/client'
import {

} from '@tanstack/react-query'
import {
  Box,
  Typography,
  Alert,
} from "@mui/material";
import CategoryItem from './CategoryItem';
import UseCategories from '../../hooks/UseCategories';
import { useTranslation } from 'react-i18next';
export default function Categories() {
    
    const {data,isLoading,isError, error }=UseCategories()
    const {t} = useTranslation();
  console.log("Categories data : ",data)
  if(isLoading) return <CircularProgress/>
  if(isError) return <Alert severity="error">{t('home.loadcategorieserror')}</Alert>
    console.log("error :",error);                       
    return (

      <Box sx={{display:'flex',flexDirection:'column',gap:{xs:4,md:8}}}>
      <Box sx={{display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',gap:1}}>
        <Typography variant="overline" sx={{color:'primary.main',fontWeight:800}}>COLLECTIONS</Typography>
        <Typography sx={{fontWeight:{xs:500,md:700},textAlign:{xs:'center',sm:'left'}}} component="h2" variant="h4">
         Shop by Category
        </Typography>
        <Typography sx={{color:'text.secondary'}} variant="body1">
         Browse through our most popular curated departments.
        </Typography>
      </Box>
      
        <Box sx={{display:'grid',gridTemplateColumns:{
            xs:'repeat(1,1fr)',
            sm:'repeat(2,1fr)',
            md:'repeat(4,1fr)'
        },gap:2}}>
       
        {data.map((category)=>(
            <CategoryItem category={category} />
        ))}
                    </Box>

    </Box>
  )
}
