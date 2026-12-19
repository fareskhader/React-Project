import { Rating, Typography } from '@mui/material'
import { Box } from '@mui/system'
import sarah from '../../../assets/images/ReviewSectionImages/Sarah_Jenkins.png'
import amina from '../../../assets/images/ReviewSectionImages/Amina_Patel.png'
import david from '../../../assets/images/ReviewSectionImages/David_Miller.png'
import elina from '../../../assets/images/ReviewSectionImages/Elena_Rostova.png'
import lucas from '../../../assets/images/ReviewSectionImages/Lucas_Vance.png'
import marcus from '../../../assets/images/ReviewSectionImages/Marcus_Chen.png'


export default function ReviewsSection() {
  return (
    <Box sx={{display:'flex',flexDirection:'column',pb:{xs:4,md:8},gap:{xs:4,md:8}}}>
      <Box sx={{display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',gap:1}}>
        <Typography variant="overline" sx={{color:'primary.main',fontWeight:800}}>REVIEWS</Typography>
        <Typography sx={{fontWeight:{xs:500,md:700},textAlign:{xs:'center',sm:'left'}}} component="h2" variant="h4">
        What Our Customers Say
        </Typography>
        <Typography sx={{color:'text.secondary'}} variant="body1">
        Real feedback from shoppers who appreciate mindful design.        </Typography>
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(1,1fr)",
            sm: "repeat(2,1fr)",
            md: "repeat(3,1fr)",
          },
          gap: 2,
          
          
        }}
      >
        <Box sx={{display:'flex',flexDirection:'column',gap:{xs:1,md:2},borderRadius:1,borderColor:'warmGray.main',bgcolor:'slateSoft.main',p:4}}>
           <Rating value='5'sx={{color:'primary.main',mb:1}} size='small' precision={0.1}  readOnly />
        <Typography sx={{color:'text.secondary',fontSize:15,mb:1,flexGrow:1,minHeight:{md:80}}} >
         “Exceptional quality and lightning-fast delivery.
MUIShop has completely transformed my
shopping experience with its uncluttered
aesthetics.”   
        </Typography>
        <Box sx={{display:'flex',alignItems:'center' , gap:1}}>

            <Box
  component="img"
  src={sarah}
  alt="SarahPhoto"
  sx={{ width:40,height:40, borderRadius: 3, objectFit: "cover" }}
/>
            <Box sx={{}}>    
        <Typography sx={{fontWeight:700,fontSize:15}} >Sarah Jenkins</Typography>
        <Typography sx={{fontSize:13}}>Product Designer</Typography>
        </Box>
        </Box>


         </Box>
          
            <Box sx={{display:'flex',flexDirection:'column',gap:{xs:1,md:2},borderRadius:1,borderColor:'warmGray.main',bgcolor:'slateSoft.main',p:4}}>
           <Rating value='5'sx={{color:'primary.main',mb:1}} size='small' precision={0.1}  readOnly />
        <Typography sx={{color:'text.secondary',fontSize:15,mb:1,flexGrow:1,minHeight:{md:80}}} >
        “The clean interface makes finding essentials so
straightforward, and customer service resolved
my setup inquiry immediately.”  
        </Typography>
        <Box sx={{display:'flex',alignItems:'center' , gap:1}}>

            <Box
  component="img"
  src={david}
  alt="SarahPhoto"
  sx={{ width:40,height:40, borderRadius: 3, objectFit: "cover" }}
/>
            <Box sx={{}}>    
        <Typography sx={{fontWeight:700,fontSize:15}} >David Miller</Typography>
        <Typography sx={{fontSize:13}}>Software Engineer</Typography>
        </Box>
        </Box>


         </Box>

          <Box sx={{display:'flex',flexDirection:'column',gap:{xs:1,md:2},borderRadius:1,borderColor:'warmGray.main',bgcolor:'slateSoft.main',p:4}}>
           <Rating value='5'sx={{color:'primary.main',mb:1}} size='small' precision={0.1}  readOnly />
        <Typography sx={{color:'text.secondary',fontSize:15,mb:1,flexGrow:1,minHeight:{md:80}}} >
        “High quality goods, sturdy packaging, and very
reliable updates throughout shipping. Will
definitely buy more home decor pieces.” 
        </Typography>
        <Box sx={{display:'flex',alignItems:'center' , gap:1}}>

            <Box
  component="img"
  src={elina}
  alt="SarahPhoto"
  sx={{ width:40,height:40, borderRadius: 3, objectFit: "cover" }}
/>
            <Box sx={{}}>    
        <Typography sx={{fontWeight:700,fontSize:15}} >Elena Rostova</Typography>
        <Typography sx={{fontSize:13}}>Architect</Typography>
        </Box>
        </Box>


         </Box>
          <Box sx={{display:'flex',flexDirection:'column',gap:{xs:1,md:2},borderRadius:1,borderColor:'warmGray.main',bgcolor:'slateSoft.main',p:4}}>
           <Rating value='5'sx={{color:'primary.main',mb:1}} size='small' precision={0.1}  readOnly />
        <Typography sx={{color:'text.secondary',fontSize:15,mb:1,flexGrow:1,minHeight:{md:80}}} >
        “The aluminum desk stand and mechanical
keyboard exceed expectations in finish and
ergonomics. Premium design at honest prices.”   
        </Typography>
        <Box sx={{display:'flex',alignItems:'center' , gap:1}}>

            <Box
  component="img"
  src={marcus}
  alt="SarahPhoto"
  sx={{ width:40,height:40, borderRadius: 3, objectFit: "cover" }}
/>
            <Box sx={{}}>    
        <Typography sx={{fontWeight:700,fontSize:15}} >Marcus Chen</Typography>
        <Typography sx={{fontSize:13}}>Creative Director</Typography>
        </Box>
        </Box>


         </Box>
          <Box sx={{display:'flex',flexDirection:'column',gap:{xs:1,md:2},borderRadius:1,borderColor:'warmGray.main',bgcolor:'slateSoft.main',p:4}}>
           <Rating value='5'sx={{color:'primary.main',mb:1}} size='small' precision={0.1}  readOnly />
        <Typography sx={{color:'text.secondary',fontSize:15,mb:1,flexGrow:1,minHeight:{md:80}}} >
         “Every ceramic item I ordered came meticulously
wrapped. Their color palette choices for everyday
products bring warmth to my space.”  
        </Typography>
        <Box sx={{display:'flex',alignItems:'center' , gap:1}}>

            <Box
  component="img"
  src={amina}
  alt="SarahPhoto"
  sx={{ width:40,height:40, borderRadius: 3, objectFit: "cover" }}
/>
            <Box sx={{}}>    
        <Typography sx={{fontWeight:700,fontSize:15}} >Amina Patel</Typography>
        <Typography sx={{fontSize:13}}>Interior Stylist</Typography>
        </Box>
        </Box>


         </Box>
          <Box sx={{display:'flex',flexDirection:'column',gap:{xs:1,md:2},borderRadius:1,borderColor:'warmGray.main',bgcolor:'slateSoft.main',p:4}}>
           <Rating value='5'sx={{color:'primary.main',mb:1}} size='small' precision={0.1}  readOnly />
        <Typography sx={{color:'text.secondary',fontSize:15,mb:1,flexGrow:1,minHeight:{md:80}}} >
         “Ordered workspace items for our whole team
studio. The build quality, smooth textures, and
prompt support made it a flawless order.”  
        </Typography>
        <Box sx={{display:'flex',alignItems:'center' , gap:1}}>

            <Box
  component="img"
  src={lucas}
  alt="SarahPhoto"
  sx={{ width:40,height:40, borderRadius: 3, objectFit: "cover" }}
/>
            <Box sx={{}}>    
        <Typography sx={{fontWeight:700,fontSize:15}} >Lucas Vance</Typography>
        <Typography sx={{fontSize:13}}>Studio Lead</Typography>
        </Box>
        </Box>


         </Box>
      </Box>
      </Box>

      

  )
}
