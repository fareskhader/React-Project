import axiosInstance from '../api/axiosInstance';
import { useQuery } from '@tanstack/react-query';
import { getProductParams } from '../utils/ProductParams';

export default function UseGetProductByCategoryId(categoryId,filters) {


    const getProductByCategoryId = async()=>{
        const response = await axiosInstance.get(`Products/category/${categoryId}`,{
          params:getProductParams(filters)
        });
        return response.data.response
    }

  return useQuery({
    queryKey:['ProductsByCategoryId', categoryId,filters],
    queryFn:getProductByCategoryId,
    staleTime:1000*60*15
  })
}
