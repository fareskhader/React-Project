import { Alert, Box, Card, CardContent, CircularProgress, Typography } from '@mui/material';
import UseProfile from '../../../hooks/UseProfile';
import { green } from '@mui/material/colors';

export default function ProfileOrders() {
  const {data,isPending,isError,error} = UseProfile();
 if (isPending) return <CircularProgress />;
  if (isError) return <Alert severity="error">{error.message}</Alert>;
  console.log("================");

  const activeOrders=data.orders.filter(
    (order)=>order.status==="Active"
  )

  console.log(data.orders); 
  console.log(data.orders[0]);
  console.log("================");

  return (
    <Box>
       <Typography variant="h5" mb={2}>
    My Orders
  </Typography>
    <Box  sx={{
      maxHeight: '600px',
      overflowY: 'auto',
      pr: 1,
    }}>
      <CardContent variant="h1" component={'h2'}  sx={{"& .MuiTypography-root":{fontWeight:'bold'},fontWeight:'bold' ,color:'primary.main',m:1,display:'flex', justifyContent:'space-between',alignItems:'center', gap:1,border:1,borderColor:'primary.main',borderRadius:2}}>
          <Typography>Order Id </Typography>
                <Typography>Amount Paid</Typography>
                <Typography sx={{display:{xs:'none',md:'block'}}}>
                  Date
                </Typography>
        <Typography sx={{display:{xs:'none',sm:'block'}}}>Satus </Typography>
      </CardContent>
      
   {activeOrders.map(
    (order)=>(
      <Card sx={{width:'100%'}}>
        <CardContent sx={{color:'primary.main',m:1,display:'flex', justifyContent:'space-between',alignItems:'center', gap:1,border:1,borderColor:'primary.main',borderRadius:2}}>
        <Typography>{order.id}</Typography>
                <Typography>{order.amountPaid}</Typography>
               <Typography sx={{display:{xs:'none',md:'block'}}}> {new Date(order.orderDate).toLocaleDateString()}</Typography>
        <Typography sx={{display:{xs:'none',sm:'block'}}}> {order.status}</Typography>
        </CardContent>
      </Card>
    )
   )}
    </Box>
    </Box>
  )
}
