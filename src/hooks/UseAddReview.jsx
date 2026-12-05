import AuthAxiosInstance from '../api/AuthAxiosInstance'
import { useMutation, useQueryClient } from '@tanstack/react-query'

export default function UseAddReview({productId}) {
        const queryClient = useQueryClient();
    
    const addReview = async (ReviewData)=>{
      try {
    const response = await AuthAxiosInstance.post(
      `Products/${productId}/reviews`,
      ReviewData
    );

    return response.data;

  } catch (error) {
    console.log("Status:", error.response?.status);
    console.log("Server Error:", error.response?.data);
    console.log("Sent Data:", ReviewData);

    throw error;
  }
}

  return useMutation({
      mutationFn:addReview,
      onSuccess:()=>{
        queryClient.invalidateQueries({
          queryKey:['ProductDetails',productId]
        })
      }
      
    })
}
