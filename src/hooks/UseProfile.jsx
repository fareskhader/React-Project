import { useQuery } from "@tanstack/react-query";
import AuthAxiosInstance from "../api/AuthAxiosInstance";

export default function UseProfile() {
const getProfile=async()=>{
    const response = await AuthAxiosInstance.get("Profile");
    console.log("raw  : ", response.data);
    return response.data;
}

  return useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
    staleTime:1000*60*5
  })
}
