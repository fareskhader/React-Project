import { Box, SvgIcon, Typography } from "@mui/material";
import React from "react";
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import Secure from '../../../assets/Icons/Secure Payment (1).svg'
import EasyReturn from '../../../assets/Icons/EasyReturn.svg'
import support from '../../../assets/Icons/support.svg'


export default function FeatureSection() {
  const FeatureItemSx = {
  transition: "transform 0.5s ease, color  ease",
  "&:hover": {
    transform: "scale(1.1)",
    bgcolor: "PastelMintGreen.main",

  },
  
};
  return (
    <Box sx={{display:'flex',flexDirection:'column',gap:{xs:4,md:8}}}>
      <Box sx={{display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',gap:1}}>
        <Typography variant="overline" sx={{color:'primary.main',fontWeight:800}}>WHY CHOOSE MUISHOP</Typography>
        <Typography sx={{fontWeight:{xs:500,md:700},textAlign:{xs:'center',sm:'left'}}} component="h2" variant="h4">
          Designed for Effortless Shopping
        </Typography>
        <Typography sx={{color:'text.secondary'}} variant="body1">
          Enjoy standard-setting perks and customer protection with every order.
        </Typography>
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(1,1fr)",
            sm: "repeat(2,1fr)",
            md: "repeat(4,1fr)",
          },
          gap: 2,
          
        }}
      >
        <Box sx={{...FeatureItemSx,p:4,borderRadius:1,border:1,borderColor:'mintSoft.main',bgcolor:'slateSoft.main', display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
       <Box sx={{mb:2,p:2,bgcolor:'mintSoft.main',borderRadius:2}}>
        <LocalShippingOutlinedIcon  sx={{width:'27.5px',color:'primary.main'}}/>
       </Box>
        <Typography  sx={{fontSize:18,fontWeight:600,py:'4xp',mb:1,color:'gray.main'}} >
          Free Shipping
        </Typography>
        <Typography sx={{fontSize:'13px',color:'text.secodary',textAlign:'center'}}>
          On all orders over $50 with tracked
express delivery.
        </Typography>
        </Box>
         <Box sx={{...FeatureItemSx,p:4,border:1,borderColor:'mintSoft.main',borderRadius:1,bgcolor:'slateSoft.main', display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
       <Box sx={{mb:2,p:2,bgcolor:'mintSoft.main',borderRadius:2}}>
 <Box
  component="img"
  src={Secure}
  alt="security Icon"
  sx={{
    width: 24,
    height: 24
  }}
/>       </Box>
      
        <Typography  sx={{fontSize:18,fontWeight:600,py:'4xp',mb:1,color:'gray.main'}} >
         Secure Payment
        </Typography>
        <Typography sx={{fontSize:'13px',color:'text.secodary',textAlign:'center'}}>
         100% protected end-to-end
encrypted checkout
        </Typography>
        </Box>

         <Box sx={{...FeatureItemSx,p:4,borderRadius:1,border:1,borderColor:'mintSoft.main',bgcolor:'slateSoft.main', display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
      < Box sx={{mb:2,p:2,bgcolor:'mintSoft.main',borderRadius:2}}>
 <Box
  component="img"
  src={EasyReturn}
  alt="easyReturnIcon"
  sx={{
    width: 24,
    height: 24
  }}
/>       </Box>
        <Typography  sx={{fontSize:18,fontWeight:600,py:'4xp',mb:1,color:'gray.main'}} >
          Easy Returns
        </Typography>
        <Typography sx={{fontSize:'13px',color:'text.secodary',textAlign:'center'}}>
          30-day hassle-free return and
replacement policy.
        </Typography>
        </Box>
         <Box sx={{...FeatureItemSx,p:4,border:1,borderColor:'mintSoft.main',
          borderRadius:1,bgcolor:'slateSoft.main', display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
      < Box sx={{mb:2,p:2,bgcolor:'mintSoft.main',borderRadius:2}}>
 <Box
  component="img"
  src={support}
  alt="Support Icon"
  sx={{
    width: 24,
    height: 24
  }}
/>       </Box>
        <Typography  sx={{fontSize:18,fontWeight:600,py:'4xp',mb:1,color:'gray.main'}} >
        24/7 Support
        </Typography>
        <Typography sx={{fontSize:'13px',color:'text.secodary',textAlign:'center'}}>
       Dedicated round-the-clock
customer assistance team.
        </Typography>
        </Box>
        
        
      </Box>
      </Box>
  );
}
