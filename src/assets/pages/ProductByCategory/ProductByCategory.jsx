import React, { useState } from 'react'
import { useParams } from 'react-router'
import UseGetProductByCategoryId from '../../../hooks/UseGetProductByCategoryId';
import { Alert, Box, CircularProgress, Typography } from '@mui/material';
import ProductSort from '../../../components/products/ProductSort';
import PrductItem from '../../../components/products/PrductItem';
import { useTranslation } from 'react-i18next';
export default function ProductByCategory() {
    const { categoryId } = useParams();
const [filters,setfilters]=useState({ sortBy: 'price', ascending: true, page: 1, limit: 3})
const {t} = useTranslation();
const { data, isPending: isFilteredPending, isError: isFilteredError } = UseGetProductByCategoryId(categoryId, filters);

if (isFilteredPending) return <CircularProgress />;
if (isFilteredError) return <Alert severity="error">Failed to load filtered products</Alert>;
    if (data.length === 0) {
  return <Typography>No products in this category</Typography>;
}
console.log("Current filters:", filters);
  return (
     <Box>
       <ProductSort filters={filters} setFilters={setfilters} />
            <Typography variant='h5' component={'h2'} sx={{mb:2}}>{t('home.products')}</Typography>
            <Box sx={{display:'grid',gridTemplateColumns:{
                xs:'repeat(1,1fr)',
                sm:'repeat(2,1fr)',
                md:'repeat(3,1fr)'
            },gap:2}}>
                
            {data?.map((product)=>(
                <PrductItem product={product} />
            ))}
                        </Box>
    
        </Box>
    
    
  )
}
