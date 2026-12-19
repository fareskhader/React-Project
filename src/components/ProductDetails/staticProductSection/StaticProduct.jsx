import { Box, Button, Card, CardActions, Rating, Typography } from '@mui/material'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ErgonomicAluminumLaptopStand from "../../../assets/images/staticProductImages/ErgonomicAluminumLaptopStand.png";
import InsulatedStainlessWaterBottle from "../../../assets/images/staticProductImages/Insulated_Stainless_Water_Bottle.png";
import MinimalistLEDDeskLamp from "../../../assets/images/staticProductImages/MinimalistLEDDeskLamp.png";
import MinimalistSmartWatch from "../../../assets/images/staticProductImages/MinimalistSmartWatch.png";
import PortableBluetoothSpeaker from "../../../assets/images/staticProductImages/PortableBluetoothSpeaker.png";
import StudioUSBCondenseMicrophone from "../../../assets/images/staticProductImages/StudioUSB-C CondenseMicrophone.png";
import UrbanCommuteBackpack from "../../../assets/images/staticProductImages/UrbanCommuteBackpack.png";
import WirelessMechanicalKeyboard from "../../../assets/images/staticProductImages/WirelessMechanicalKeyboard.png";
export default function StaticProduct() {
  return (
    <Box sx={{display:'flex',flexDirection:'column',gap:2}}>
        <Box sx={{display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'start'}}>
        <Typography variant="overline" sx={{color:'primary.main',fontWeight:800}}>YOU MAY ALSO LIKE</Typography>
        <Typography sx={{fontWeight:{xs:500,md:700},textAlign:{xs:'center',sm:'left'}}} component="h2" variant="h4">
          Other Products
        </Typography>
        <Typography sx={{color:'text.secondary'}} variant="body1">
Customers who viewed this item also considered        </Typography>
      </Box>
    <Box
    sx={{display:'grid',gridTemplateColumns:{
          xs:'repeat(1,1fr)',
          sm:'repeat(2,1fr)',
          md:'repeat(4,1fr)'
    },gap:1}}
    >
               <Card sx={{p:1,}}>
            <Box
            component='img'
            src={WirelessMechanicalKeyboard}
            sx={{width:'100%'}}
            />
            <Box sx={{display:'flex',flexDirection:'column',}}>
                <Box sx={{display:'flex',flexDirection:'column',gap:1}}>
        <Typography variant="overline" sx={{fontSize:11,color:'primary.main',fontWeight:600}}>KEYBOARDS</Typography>
         <Typography sx={{color:'text.primary',fontSize:14,fontWeight:700}}>Wireless Mechanical Keyboard</Typography>
               <Box sx={{display:'flex',alignItems:'center', gap:1}}>
                <Rating size='small' value={5} readOnly></Rating>
                <Typography sx={{fontSize:12,color:'text.primary'}}>(84)</Typography>
                </Box>
                         <Typography sx={{color:'text.primary',fontSize:14,fontWeight:700}}>$129.00</Typography>
<CardActions sx={{ pb: 2, pt: 0.5 }}>
        <Button
          fullWidth
          variant="contained"
          startIcon={<ShoppingCartIcon />}
          sx={{width:'100%', borderRadius: 1, textTransform: "none", fontWeight: 600 }}
        >
          Add to Cart
        </Button>
      </CardActions>
                </Box>
            </Box>
        </Card>

        <Card sx={{p:1,}}>
            <Box
            component='img'
            src={MinimalistSmartWatch}
            sx={{width:'100%'}}
            />
            <Box sx={{display:'flex',flexDirection:'column',}}>
                <Box sx={{display:'flex',flexDirection:'column',gap:1}}>
        <Typography variant="overline" sx={{fontSize:11,color:'primary.main',fontWeight:600}}>WEARABLES</Typography>
         <Typography sx={{color:'text.primary',fontSize:14,fontWeight:700}}>Minimalist Smart Watch</Typography>
               <Box sx={{display:'flex',alignItems:'center', gap:1}}>
                <Rating size='small' value={4.5} precision={0.5} readOnly></Rating>
                <Typography sx={{fontSize:12,color:'text.primary'}}>(112)</Typography>
                </Box>
                         <Typography sx={{color:'text.primary',fontSize:14,fontWeight:700}}>$199.00</Typography>
<CardActions sx={{ pb: 2, pt: 0.5 }}>
        <Button
          fullWidth
          variant="contained"
          startIcon={<ShoppingCartIcon />}
          sx={{width:'100%', borderRadius: 1, textTransform: "none", fontWeight: 600 }}
        >
          Add to Cart
        </Button>
      </CardActions>
                </Box>
            </Box>
        </Card>

        <Card sx={{p:1,}}>
            <Box
            component='img'
            src={ErgonomicAluminumLaptopStand}
            sx={{width:'100%'}}
            />
            <Box sx={{display:'flex',flexDirection:'column',}}>
                <Box sx={{display:'flex',flexDirection:'column',gap:1}}>
        <Typography variant="overline" sx={{fontSize:11,color:'primary.main',fontWeight:600}}>WORKSPACE</Typography>
         <Typography sx={{color:'text.primary',fontSize:14,fontWeight:700}}>Ergonomic Aluminum Laptop Stand</Typography>
               <Box sx={{display:'flex',alignItems:'center', gap:1}}>
                <Rating size='small' value={5} readOnly></Rating>
                <Typography sx={{fontSize:12,color:'text.primary'}}>(64)</Typography>
                </Box>
                         <Typography sx={{color:'text.primary',fontSize:14,fontWeight:700}}>$59.00</Typography>
<CardActions sx={{ pb: 2, pt: 0.5 }}>
        <Button
          fullWidth
          variant="contained"
          startIcon={<ShoppingCartIcon />}
          sx={{width:'100%', borderRadius: 1, textTransform: "none", fontWeight: 600 }}
        >
          Add to Cart
        </Button>
      </CardActions>
                </Box>
            </Box>
        </Card>

        <Card sx={{p:1,}}>
            <Box
            component='img'
            src={PortableBluetoothSpeaker}
            sx={{width:'100%'}}
            />
            <Box sx={{display:'flex',flexDirection:'column',}}>
                <Box sx={{display:'flex',flexDirection:'column',gap:1}}>
        <Typography variant="overline" sx={{fontSize:11,color:'primary.main',fontWeight:600}}>AUDIO</Typography>
         <Typography sx={{color:'text.primary',fontSize:14,fontWeight:700}}>Portable Bluetooth Speaker</Typography>
               <Box sx={{display:'flex',alignItems:'center', gap:1}}>
                <Rating size='small' value={4.5} precision={0.5} readOnly></Rating>
                <Typography sx={{fontSize:12,color:'text.primary'}}>(96)</Typography>
                </Box>
                         <Typography sx={{color:'text.primary',fontSize:14,fontWeight:700}}>$79.00</Typography>
<CardActions sx={{ pb: 2, pt: 0.5 }}>
        <Button
          fullWidth
          variant="contained"
          startIcon={<ShoppingCartIcon />}
          sx={{width:'100%', borderRadius: 1, textTransform: "none", fontWeight: 600 }}
        >
          Add to Cart
        </Button>
      </CardActions>
                </Box>
            </Box>
        </Card>

        <Card sx={{p:1,}}>
            <Box
            component='img'
            src={MinimalistLEDDeskLamp}
            sx={{width:'100%'}}
            />
            <Box sx={{display:'flex',flexDirection:'column',}}>
                <Box sx={{display:'flex',flexDirection:'column',gap:1}}>
        <Typography variant="overline" sx={{fontSize:11,color:'primary.main',fontWeight:600}}>LIGHTING</Typography>
         <Typography sx={{color:'text.primary',fontSize:14,fontWeight:700}}>Minimalist LED Desk Lamp</Typography>
               <Box sx={{display:'flex',alignItems:'center', gap:1}}>
                <Rating size='small' value={5} readOnly></Rating>
                <Typography sx={{fontSize:12,color:'text.primary'}}>(57)</Typography>
                </Box>
                         <Typography sx={{color:'text.primary',fontSize:14,fontWeight:700}}>$64.00</Typography>
<CardActions sx={{ pb: 2, pt: 0.5 }}>
        <Button
          fullWidth
          variant="contained"
          startIcon={<ShoppingCartIcon />}
          sx={{width:'100%', borderRadius: 1, textTransform: "none", fontWeight: 600 }}
        >
          Add to Cart
        </Button>
      </CardActions>
                </Box>
            </Box>
        </Card>

        <Card sx={{p:1,}}>
            <Box
            component='img'
            src={StudioUSBCondenseMicrophone}
            sx={{width:'100%'}}
            />
            <Box sx={{display:'flex',flexDirection:'column',}}>
                <Box sx={{display:'flex',flexDirection:'column',gap:1}}>
        <Typography variant="overline" sx={{fontSize:11,color:'primary.main',fontWeight:600}}>AUDIO</Typography>
         <Typography sx={{color:'text.primary',fontSize:14,fontWeight:700}}>Studio USB-C Condenser Microphone</Typography>
               <Box sx={{display:'flex',alignItems:'center', gap:1}}>
                <Rating size='small' value={4.5} precision={0.5} readOnly></Rating>
                <Typography sx={{fontSize:12,color:'text.primary'}}>(78)</Typography>
                </Box>
                         <Typography sx={{color:'text.primary',fontSize:14,fontWeight:700}}>$149.00</Typography>
<CardActions sx={{ pb: 2, pt: 0.5 }}>
        <Button
          fullWidth
          variant="contained"
          startIcon={<ShoppingCartIcon />}
          sx={{width:'100%', borderRadius: 1, textTransform: "none", fontWeight: 600 }}
        >
          Add to Cart
        </Button>
      </CardActions>
                </Box>
            </Box>
        </Card>

        <Card sx={{p:1,}}>
            <Box
            component='img'
            src={UrbanCommuteBackpack}
            sx={{width:'100%'}}
            />
            <Box sx={{display:'flex',flexDirection:'column',}}>
                <Box sx={{display:'flex',flexDirection:'column',gap:1}}>
        <Typography variant="overline" sx={{fontSize:11,color:'primary.main',fontWeight:600}}>TRAVEL GEAR</Typography>
         <Typography sx={{color:'text.primary',fontSize:14,fontWeight:700}}>Urban Commute Backpack</Typography>
               <Box sx={{display:'flex',alignItems:'center', gap:1}}>
                <Rating size='small' value={5} readOnly></Rating>
                <Typography sx={{fontSize:12,color:'text.primary'}}>(104)</Typography>
                </Box>
                         <Typography sx={{color:'text.primary',fontSize:14,fontWeight:700}}>$89.00</Typography>
<CardActions sx={{ pb: 2, pt: 0.5 }}>
        <Button
          fullWidth
          variant="contained"
          startIcon={<ShoppingCartIcon />}
          sx={{width:'100%', borderRadius: 1, textTransform: "none", fontWeight: 600 }}
        >
          Add to Cart
        </Button>
      </CardActions>
                </Box>
            </Box>
        </Card>

        <Card sx={{p:1,}}>
            <Box
            component='img'
            src={InsulatedStainlessWaterBottle}
            sx={{width:'100%'}}
            />
            <Box sx={{display:'flex',flexDirection:'column',}}>
                <Box sx={{display:'flex',flexDirection:'column',gap:1}}>
        <Typography variant="overline" sx={{fontSize:11,color:'primary.main',fontWeight:600}}>LIFESTYLE</Typography>
         <Typography sx={{color:'text.primary',fontSize:14,fontWeight:700}}>Insulated Stainless Water Bottle</Typography>
               <Box sx={{display:'flex',alignItems:'center', gap:1}}>
                <Rating size='small' value={4.5} precision={0.5} readOnly></Rating>
                <Typography sx={{fontSize:12,color:'text.primary'}}>(43)</Typography>
                </Box>
                         <Typography sx={{color:'text.primary',fontSize:14,fontWeight:700}}>$38.00</Typography>
<CardActions sx={{ pb: 2, pt: 0.5 }}>
        <Button
          fullWidth
          variant="contained"
          startIcon={<ShoppingCartIcon />}
          sx={{width:'100%', borderRadius: 1, textTransform: "none", fontWeight: 600 }}
        >
          Add to Cart
        </Button>
      </CardActions>
                </Box>
            </Box>
        </Card>

    </Box>
    </Box>
  )
}
