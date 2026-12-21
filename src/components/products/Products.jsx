import React, { useEffect, useState } from 'react'
import axios from 'axios'
import CircularProgress from '@mui/material/CircularProgress';
import ReactDOM from 'react-dom/client'

import {
  TextField,
  Container,
  Box,
  Typography,
  Button,
  Divider,
  Alert,
  Chip,
  Pagination
} from "@mui/material";
import UseProducts from '../../hooks/UseProducts'
import PrductItem from './PrductItem'
import { useTranslation } from 'react-i18next';
import ProductSort from './ProductSort';
export default function Products() {
  const [filters, setFilters] = useState({ sortBy: 'price', ascending: true, page: 1, limit: 6});

    const {data:productsResponse,isPending,isError}=UseProducts(filters);
    const {t} = useTranslation();
    console.log("productresponse : ", productsResponse)
    
      if(isPending) return <CircularProgress/>
      if(isError) return <Alert severity="error">{t('home.loadproductserror')}</Alert>

  return (
           
    <Box sx={{display:'flex',flexDirection:'column',gap:{xs:2,md:4}}}>
          <Box sx={{display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',gap:1}}>
            <Typography variant="overline" sx={{color:'primary.main',fontWeight:800}}>CURATED SELECTION</Typography>
            <Typography sx={{fontWeight:{xs:500,md:700},textAlign:{xs:'center',sm:'left'}}} component="h2" variant="h4">
            Featured Products
            </Typography>
            <Typography sx={{color:'text.secondary'}} variant="body1">
             Handpicked essentials loved by our design and developer community.
            </Typography>
          </Box>
            <ProductSort filters={filters} setFilters={setFilters} />        
            <Box sx={{display:'grid',gridTemplateColumns:{
                xs:'repeat(1,1fr)',
                sm:'repeat(2,1fr)',
                md:'repeat(3,1fr)'
            },gap:2}}>
           
           {productsResponse.length === 0 ? (
      <Typography>No products found in this page</Typography>
    ) : (
      productsResponse.map((product) => (
        <PrductItem key={product.id} product={product} />
      ))
    )}  
                        </Box>
                        <Pagination
  count={10}
  page={filters.page}
  variant='outlined'
  onChange={(e, value) => setFilters((prev) => ({ ...prev, page: value }))}
  color="primary"
  sx={{ alignSelf: "center" }}
/>
    
        </Box>
  )
}
