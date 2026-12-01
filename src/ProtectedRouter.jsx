import React from 'react'
import { useAuthStore } from './store/useAuthStore';
import { Navigate, Outlet } from 'react-router';
import Cart from './assets/pages/cart/Cart';

export default function ProtectedRouter({children}) {

    const token=useAuthStore((state)=>state.token);

    if(!token){
        return <Navigate to="/login" />
    }
  return <Outlet/>;
}
