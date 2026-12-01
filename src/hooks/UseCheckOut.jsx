import { useMutation, useQueryClient } from '@tanstack/react-query';
import AuthAxiosInstance from '../api/AuthAxiosInstance';
import UseClearCart from './UseClearCart';

export default function UseCheckOut() {

    const queryClient=useQueryClient();
    
    const checkout= async(paymentMethod)=>{
        const response = await AuthAxiosInstance.post("/Checkouts", {
           PaymentMethod: paymentMethod        
    })  
    return response.data;
    }
  return useMutation(
{
    mutationFn: checkout,
     onSuccess:()=>{
        queryClient.invalidateQueries({queryKey:['cart']})
    },
}   
);
}
