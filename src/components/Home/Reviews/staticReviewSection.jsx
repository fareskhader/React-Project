import { Rating, Typography } from '@mui/material'
import { Box } from '@mui/system'
import sarah from '../../../assets/images/ReviewSectionImages/Sarah_Jenkins.png'
import amina from '../../../assets/images/ReviewSectionImages/Amina_Patel.png'
import david from '../../../assets/images/ReviewSectionImages/David_Miller.png'
import elina from '../../../assets/images/ReviewSectionImages/Elena_Rostova.png'
import lucas from '../../../assets/images/ReviewSectionImages/Lucas_Vance.png'
import marcus from '../../../assets/images/ReviewSectionImages/Marcus_Chen.png'

export default function StaticReviewsSection() {
  return (
    <Box sx={{display:'flex',flexDirection:'column',pb:{xs:4,md:8},gap:{xs:4,md:8}}}>
     
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(1,1fr)",
            sm: "repeat(2,1fr)",
          },
          gap: 2,
        }}
      >
        <Box sx={{display:'flex',flexDirection:'column',gap:{xs:1,md:2},borderRadius:1,borderColor:'warmGray.main',bgcolor:'slateSoft.main',p:4}}>
          <Rating value={5} sx={{color:'primary.main',mb:1}} size='small' precision={0.1} readOnly />
          <Typography sx={{color:'text.secondary',fontSize:15,mb:1,flexGrow:1,minHeight:{md:80}}}>
            “Exactly as described and arrived earlier than expected. The quality feels solid and the packaging was well done.”
          </Typography>
          <Box sx={{display:'flex',alignItems:'center',gap:1}}>
            <Box component="img" src={sarah} alt="Sarah Jenkins" sx={{width:40,height:40,borderRadius:3,objectFit:"cover"}} />
            <Box>
              <Typography sx={{fontWeight:700,fontSize:15}}>Sarah Jenkins</Typography>
              <Typography sx={{fontSize:13}}>Verified Buyer</Typography>
            </Box>
          </Box>
        </Box>

        <Box sx={{display:'flex',flexDirection:'column',gap:{xs:1,md:2},borderRadius:1,borderColor:'warmGray.main',bgcolor:'slateSoft.main',p:4}}>
          <Rating value={5} sx={{color:'primary.main',mb:1}} size='small' precision={0.1} readOnly />
          <Typography sx={{color:'text.secondary',fontSize:15,mb:1,flexGrow:1,minHeight:{md:80}}}>
            “Great value for the price. Setup was simple, and customer support answered my question within minutes.”
          </Typography>
          <Box sx={{display:'flex',alignItems:'center',gap:1}}>
            <Box component="img" src={david} alt="David Miller" sx={{width:40,height:40,borderRadius:3,objectFit:"cover"}} />
            <Box>
              <Typography sx={{fontWeight:700,fontSize:15}}>David Miller</Typography>
              <Typography sx={{fontSize:13}}>Verified Buyer</Typography>
            </Box>
          </Box>
        </Box>

        <Box sx={{display:'flex',flexDirection:'column',gap:{xs:1,md:2},borderRadius:1,borderColor:'warmGray.main',bgcolor:'slateSoft.main',p:4}}>
          <Rating value={5} sx={{color:'primary.main',mb:1}} size='small' precision={0.1} readOnly />
          <Typography sx={{color:'text.secondary',fontSize:15,mb:1,flexGrow:1,minHeight:{md:80}}}>
            “Well made and nicely finished. It matched the photos perfectly, and I would happily order from here again.”
          </Typography>
          <Box sx={{display:'flex',alignItems:'center',gap:1}}>
            <Box component="img" src={elina} alt="Elena Rostova" sx={{width:40,height:40,borderRadius:3,objectFit:"cover"}} />
            <Box>
              <Typography sx={{fontWeight:700,fontSize:15}}>Elena Rostova</Typography>
              <Typography sx={{fontSize:13}}>Verified Buyer</Typography>
            </Box>
          </Box>
        </Box>

        <Box sx={{display:'flex',flexDirection:'column',gap:{xs:1,md:2},borderRadius:1,borderColor:'warmGray.main',bgcolor:'slateSoft.main',p:4}}>
          <Rating value={5} sx={{color:'primary.main',mb:1}} size='small' precision={0.1} readOnly />
          <Typography sx={{color:'text.secondary',fontSize:15,mb:1,flexGrow:1,minHeight:{md:80}}}>
            “Fast shipping and careful packaging. Everything worked right out of the box, with no surprises at all.”
          </Typography>
          <Box sx={{display:'flex',alignItems:'center',gap:1}}>
            <Box component="img" src={marcus} alt="Marcus Chen" sx={{width:40,height:40,borderRadius:3,objectFit:"cover"}} />
            <Box>
              <Typography sx={{fontWeight:700,fontSize:15}}>Marcus Chen</Typography>
              <Typography sx={{fontSize:13}}>Verified Buyer</Typography>
            </Box>
          </Box>
        </Box>

        <Box sx={{display:'flex',flexDirection:'column',gap:{xs:1,md:2},borderRadius:1,borderColor:'warmGray.main',bgcolor:'slateSoft.main',p:4}}>
          <Rating value={5} sx={{color:'primary.main',mb:1}} size='small' precision={0.1} readOnly />
          <Typography sx={{color:'text.secondary',fontSize:15,mb:1,flexGrow:1,minHeight:{md:80}}}>
            “Impressed by the attention to detail. Easy ordering process, and the product exceeded what I expected.”
          </Typography>
          <Box sx={{display:'flex',alignItems:'center',gap:1}}>
            <Box component="img" src={amina} alt="Amina Patel" sx={{width:40,height:40,borderRadius:3,objectFit:"cover"}} />
            <Box>
              <Typography sx={{fontWeight:700,fontSize:15}}>Amina Patel</Typography>
              <Typography sx={{fontSize:13}}>Verified Buyer</Typography>
            </Box>
          </Box>
        </Box>

        <Box sx={{display:'flex',flexDirection:'column',gap:{xs:1,md:2},borderRadius:1,borderColor:'warmGray.main',bgcolor:'slateSoft.main',p:4}}>
          <Rating value={5} sx={{color:'primary.main',mb:1}} size='small' precision={0.1} readOnly />
          <Typography sx={{color:'text.secondary',fontSize:15,mb:1,flexGrow:1,minHeight:{md:80}}}>
            “Smooth experience from checkout to delivery. Reliable updates along the way and a product I'm happy with.”
          </Typography>
          <Box sx={{display:'flex',alignItems:'center',gap:1}}>
            <Box component="img" src={lucas} alt="Lucas Vance" sx={{width:40,height:40,borderRadius:3,objectFit:"cover"}} />
            <Box>
              <Typography sx={{fontWeight:700,fontSize:15}}>Lucas Vance</Typography>
              <Typography sx={{fontSize:13}}>Verified Buyer</Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}