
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
    const fieldSx = {
  borderRadius: 2,
  bgcolor: "background.paper",
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "primary.main",
    borderWidth: 1.5,
    borderRadius: 1,
  },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "primary.dark",
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "primary.main",
    borderWidth: 2,
  },
};

    
  return (
     <Box sx={{display:'grid',gridTemplateColumns:{
                xs:'repeat(1,1fr)',
                sm:'repeat(2,1fr)',
                md:'repeat(4,1fr)'
            },bgcolor:'mintSoft.main',p:3,borderRadius:2,gap:"2px"}}>
      <Box sx={{display:'flex',px:1,alignItems:'center',justifyContent:'center',gap:1,bgcolor:'mint.main',borderRadius:1}}>
      <Box component={'h3'} >Order By:</Box>
      <FormControl size="small" sx={{ flexGrow:1  }}>
        <Select
        sx={{ borderRadius: 2,...fieldSx }}
          aria-describedby={`${id}-helper-text`}
          labelId={`${id}-label`}
          id={id}
            MenuProps={{
    slotProps: {
      paper: {
        sx: {
          bgcolor: 'mint.main',
          borderRadius: 2,
        
          '& .MuiMenuItem-root.Mui-selected': {
            bgcolor: 'primary.main',
            color: '#fff',
          },
        },
      },
    },
  }}
              name="sortBy"

        value={filters.sortBy}
          onChange={handleSortingChange}
        >
          <MenuItem sx={{bgcolor:'mint.main',borderRadius:1}} value="name">Name</MenuItem>
          <MenuItem sx={{bgcolor:'mint.main',borderRadius:1}} value="price">Price</MenuItem>
          <MenuItem sx={{bgcolor:'mint.main',borderRadius:1}} value="rating">Rating</MenuItem>

        </Select>
       
      </FormControl>
      </Box>
            <Box sx={{display:'flex',px:1,alignItems:'center',justifyContent:'center',gap:1,bgcolor:'mint.main',borderRadius:1}}>

        <Box component={'h3'}>Order: </Box>

    <FormControl
    
    size="small" sx={{flexGrow:1 }}>
   <Select
    value={filters.ascending}
    name="ascending"
    onChange={handleSortingChange}
    sx={{ borderRadius: 2,...fieldSx }}
    MenuProps={{
    slotProps: {
      paper: {
        sx: {
          bgcolor: 'mint.main',
          borderRadius: 2,
        
          '& .MuiMenuItem-root.Mui-selected': {
            bgcolor: 'primary.main',
            color: '#fff',
          },
        },
      },
    },
  }}
  >
    <MenuItem value={true}>Ascending</MenuItem>
    <MenuItem value={false}>Descending</MenuItem>
  </Select>
</FormControl>
 </Box>
 <Box sx={{display:'flex',px:1,alignItems:'center',justifyContent:'center',gap:1,bgcolor:'mint.main',borderRadius:1}}>
      <Box component={'h3'}>Search: </Box>
<FormControl size='small' sx={{flexGrow:1, m: 1 }}>
            <OutlinedInput
            name='search'
            value={search}
            onChange={(e)=>setsearch(e.target.value)}
            type='text'
              id={`${searchId}-input`}
              placeholder='Ex :jump Rope'
              sx={{...fieldSx}}
            />
            
          </FormControl>
          </Box>
          
      <Box sx={{display:'flex',px:1,alignItems:'center',justifyContent:'center',bgcolor:'mint.main',borderRadius:1}}>
    <FormControl size='small' sx={{flexGrow:1, m: 1 }}>
            <InputLabel sx={{fontWeight:'700',color:'inherit'}} htmlFor={`${outlinedAmountId}-input`}>MinPrice</InputLabel>
            <OutlinedInput
            placeholder='0'
            name='minPrice'
            value={localmin}
            onChange={(e)=>setlocalMin(e.target.value)}
            type='number'
              id={`${outlinedAmountId}-input`}
              startAdornment={<InputAdornment position="start">$</InputAdornment>}
              label="Amount"
              sx={{
              ...fieldSx,
      '& input[type=number]': {
        MozAppearance: 'textfield',
      },
      '& input[type=number]::-webkit-outer-spin-button, & input[type=number]::-webkit-inner-spin-button': {
        WebkitAppearance: 'none',
        margin: 0,
      },
    }}
            />
            
          </FormControl>
          <Typography>-</Typography>
          <FormControl size='small' sx={{flexGrow:1, m: 1 }}>
            <InputLabel  sx={{fontWeight:'700',color:'inherit'}} htmlFor={`${outlinedMaxId}-input`}>MaxPrice</InputLabel>
            <OutlinedInput
            name='maxPrice'
            value={localmax}
            onChange={(e)=>setlocalMax(e.target.value)}
            type='number'
              id={`${outlinedMaxId}-input`}
              startAdornment={<InputAdornment position="start">$</InputAdornment>}
              label="MaxPrice"
              sx={{
                ...fieldSx,
      '& input[type=number]': {
        MozAppearance: 'textfield',
      },
      '& input[type=number]::-webkit-outer-spin-button, & input[type=number]::-webkit-inner-spin-button': {
        WebkitAppearance: 'none',
        margin: 0,
      },
    }}
            />
            
          </FormControl>
          
      </Box>

        
    </Box>
  )
}
