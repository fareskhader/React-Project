import { alpha, Box, Button, Icon, Typography } from '@mui/material'
import React from 'react'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import heroPhoto from '../../../assets/images/heroPhoto.png'
export default function HeroSection() {
  return (
    <Box sx={{display:'flex',py:{xs:6,md:12},bgcolor:'mint.main',px:6,gap:{xs:3,sm:6},alignItems:'center'
    }}>

            <Box sx={{display:'flex',flexDirection:'column',gap:{xs:1,md:3},mb:2}}>
             <Box  sx={{display:'flex',alignItems:'center',width:'fit-content',gap:1,py:1,px:2,borderRadius:2,bgcolor: (theme) => alpha(theme.palette.primary.main, 0.12),
}}>
                <AutoAwesomeOutlinedIcon sx={{color:'primary.main'}}/>
                <Typography  color="primary">NEW SEASON COLLECTION</Typography>
             </Box>
             <Box sx={{width:{xs:'100%'},fontWeight:900,m:0,fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.5rem' }}} component={'h1'}>Elevate Your Everyday Style &
Living</Box>

<Typography sx={{color:'text.primary'}}>
Discover premium curated essentials crafted with minimalist elegance
and effortless Material simplicity. Free shipping on orders over $50.
</Typography>

<Box sx={{display:'flex',flexWrap:'wrap',alignItems:'center',justifyContent:{sm:'left'},mt:1,gap:{xs:1,md:2}}}>
<Button sx={{display:'flex',width:'155px',borderRadius:1,gap:'4px'}} variant="contained">
    <Typography sx={{fontSize:'15px',fontWeight:400}}>Shop Now</Typography>
   <ArrowForwardIcon sx={{width:'15px'}}/>
</Button>
<Button sx={{display:'flex',width:'fit-content',borderRadius:1}} variant="outlined">Explore Categories</Button>
</Box>
 
            </Box>

        <Box
  component="img"
  src={heroPhoto}
  alt="Head_Phones_photo"
  sx={{display:{xs:'none',md:'flex'}}}
/>
    </Box>
  )
}
