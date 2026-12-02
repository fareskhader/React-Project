import { Alert, CircularProgress } from '@mui/material';
import UseProfile from '../../../hooks/UseProfile';

export default function ProfileOrders() {
  const {data,isPending,isError,error} = UseProfile();
 if (isPending) return <CircularProgress />;
  if (isError) return <Alert severity="error">{error.message}</Alert>;

  console.log(data); 
  console.log("faressssssssss");
  
      

  return (
    <div>ProfileOrders</div>
  )
}
