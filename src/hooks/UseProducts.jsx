import axios from 'axios'
import { useQuery } from '@tanstack/react-query' 
import axiosInstance from '../api/axiosInstance';
import { UseLanguageStore } from '../store/LanguageStore';
import {getProductParams} from '../utils/ProductParams';
 const getProducts = async(filters)=>{

    
    const response = await axiosInstance.get(`Products`,{
        params:getProductParams(filters)
    });
    console.log("Full API response:", response.data);


        return response.data.response.data
    }

export default function UseProducts(filters) {
      console.log("Filters received:", filters);

    const language = UseLanguageStore((state)=>state.language) || "en";
return useQuery({
        queryKey:['Products', language,filters ],
        queryFn :()=> getProducts(filters),
        staleTime:1000*60*15
      })
}


    
