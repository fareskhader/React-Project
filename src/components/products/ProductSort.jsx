
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { Box, InputAdornment, OutlinedInput, TextField, Typography } from '@mui/material';
import { useState,useEffect } from 'react';


export default function ProductSort({ filters, setFilters }) {
    const id = React.useId();
const outlinedAmountId = React.useId();
const outlinedMaxId = React.useId();
const searchId = React.useId();
    const [localmin,setlocalMin]= useState(filters.minPrice ?? "");
    const [localmax,setlocalMax]=useState(filters.maxPrice ?? "")
    const [search,setsearch]=useState(filters.search ?? "" )
   const handleSortingChange = (e)=>{
    setFilters((prevFilters) => ({
        ...prevFilters,
        [e.target.name]: e.target.value,
    }))
   }
   
     useEffect(
      ()=>{
        const timer = setTimeout(()=>{
          setFilters(prev=>({
            ...prev,
            minPrice:localmin,
            maxPrice:localmax,
          }))
        },500);
        return ()=>clearTimeout(timer);
      },[localmin,localmax]
     )

     useEffect(
      ()=>{
        const timer2 = setTimeout(() => {
          setFilters(prev=>({
            ...prev,
            search:search
          }))
        }, 800);
        return ()=> clearTimeout(timer2)
      },[search]
     )

    
  return (
     <Box sx={{display:'flex'}}>
      <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id={`${id}-label`}>Sort by</InputLabel>
        <Select
          aria-describedby={`${id}-helper-text`}
          labelId={`${id}-label`}
          id={id}
          name="sortBy"
        value={filters.sortBy}
        label="Sort by"
          onChange={handleSortingChange}
        >
          <MenuItem value="name">Name</MenuItem>
          <MenuItem value="price">Price</MenuItem>
          <MenuItem value="rating">Rating</MenuItem>

        </Select>
       
      </FormControl>

      <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id={`${id}-label`}>Order</InputLabel>
        <Select
          aria-describedby={`${id}-helper-text`}
          labelId={`${id}-label`}
          id={id}
          name="ascending"
          value={filters.ascending}
          label="Order"
          onChange={handleSortingChange}
        >
      <MenuItem value={true}>Ascending</MenuItem>
    <MenuItem value={false}>Descending</MenuItem>

        </Select>
       
      </FormControl>

      <Box sx={{display:'flex',alignItems:'center'}}>
    <FormControl sx={{ m: 1, width: '120px' }}>
            <InputLabel htmlFor={`${outlinedAmountId}-input`}>MinPrice</InputLabel>
            <OutlinedInput
            placeholder='0'
            name='minPrice'
            value={localmin}
            onChange={(e)=>setlocalMin(e.target.value)}
            type='number'
              id={`${outlinedAmountId}-input`}
              startAdornment={<InputAdornment position="start">$</InputAdornment>}
              label="Amount"
            />
            
          </FormControl>
          <Typography>-</Typography>
          <FormControl sx={{ m: 1, width: '120px' }}>
            <InputLabel htmlFor={`${outlinedMaxId}-input`}>MaxPrice</InputLabel>
            <OutlinedInput
            name='maxPrice'
            value={localmax}
            onChange={(e)=>setlocalMax(e.target.value)}
            type='number'
              id={`${outlinedMaxId}-input`}
              startAdornment={<InputAdornment position="start">$</InputAdornment>}
              label="MaxPrice"
            />
            
          </FormControl>
          
      </Box>
        <FormControl sx={{ m: 1, width: '120px' }}>
            <InputLabel htmlFor={`${searchId}-input`}>Search</InputLabel>
            <OutlinedInput
            name='search'
            value={search}
            onChange={(e)=>setsearch(e.target.value)}
            type='text'
              id={`${searchId}-input`}
              startAdornment={<InputAdornment position="start"></InputAdornment>}
              label="Search"
              placeholder='Search'
            />
            
          </FormControl>
    </Box>
  )
}
