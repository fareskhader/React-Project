
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';


export default function ProductSort({ filters, setFilters }) {
    const id = React.useId();


   const handleChange = (e)=>{
    setFilters((prevFilters) => ({
        ...prevFilters,
        [e.target.name]: e.target.value,
    }))
   }

  return (
     <div>
      <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id={`${id}-label`}>Sort by</InputLabel>
        <Select
          aria-describedby={`${id}-helper-text`}
          labelId={`${id}-label`}
          id={id}
          name="sortBy"
        value={filters.sortBy}
        label="Sort by"
          onChange={handleChange}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value="name">Name</MenuItem>
          <MenuItem value="price">Price</MenuItem>
          <MenuItem value="rating">Rating</MenuItem>
        </Select>
       
      </FormControl>
    </div>
  )
}
