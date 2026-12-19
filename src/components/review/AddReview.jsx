import React, { useState } from 'react'
import UseAddReview from '../../hooks/UseAddReview'
import { Alert, Box, Button, CircularProgress, Rating, TextField, Typography } from '@mui/material';

export default function AddReview({productId}) {

    const {mutate:reviewdata,isError,isPending,isSuccess ,error}= UseAddReview({productId})
    const [rating,setrating]=useState(0)
    const [comment, setComment] = useState('');


const handleSubmit = (event) => {
  event.preventDefault();

  reviewdata({
    Rating: rating,
    Comment: comment
  });
};

   if(isPending) return <CircularProgress/>
      if(isError) return <Alert severity="error">{error?.message}</Alert>


  return (
     <Box component="form" onSubmit={handleSubmit} sx={{display:'flex',flexDirection:'column',alignItems:{xs:'center',md:'start'},ml:2,justifyContent:'center'}}>
      <Box sx={{display:'flex'}}>
      <Typography component="legend" sx={{color:'primary.main',fontWeight:'800'}}>Rate This Product : </Typography>
      <Rating
      sx={{color:'primary.main'}}
        name="simple-controlled"
        value={rating}
        onChange={(event, rating) => {
          setrating(rating);
          
        }}
        
      />
      </Box>
      <TextField
       sx={{border:1,width:'80%',borderRadius:1 }}
        placeholder='Ex : this is a good Product' 
        label="type your rate here..."
         id="fullWidth"
         value={comment}
         onChange={(event)=>{
            setComment(event.target.value)
         }}
         />
         <Button type="submit" variant="contained">
  Submit Review
</Button>
         
         
      </Box>
  )
}
