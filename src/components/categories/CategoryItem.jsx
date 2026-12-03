import React from 'react'
import Card from "@mui/material/Card";
import CardContent from '@mui/material/CardContent';
import {
 
  Typography,
  
  
} from "@mui/material";
import { Link } from 'react-router';
export default function CategoryItem({category}) {
  return (
    <>
    <Card component={Link} to={`Products/category/${category.id}`} sx={{textDecoration:'none',color:'inherit'}}>
        <CardContent sx={{p:2,display:'flex',justifyContent:'center'}}>
        <Typography  component={'h1'}>{category.name}</Typography>
        <Typography  component={'h3'}>{category.id}</Typography>
        </CardContent>
    </Card>
                </>
  )
}
