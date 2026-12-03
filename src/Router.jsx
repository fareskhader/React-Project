import { createBrowserRouter } from "react-router";
import MainLayout from "./layouts/MainLayout";
import Home from "./assets/pages/Home/Home";
import AuthLayout from "./layouts/AuthLayout";
import Login from "./assets/pages/login/Login";
import Register from "./assets/pages/register/Register";
import ResetPassword from "./assets/pages/resetPassword/ResetPassword";
import SetNewPassword from "./assets/pages/setNewpassword/SetNewPassword";
import ProductDetails from "./assets/pages/productDetails/ProductDetails"
import Cart from "./assets/pages/cart/Cart";
import ProtectedRouter from "./ProtectedRouter";
import Checkout from "./assets/pages/checkout/Checkout";
import ProfileLayout from "./assets/pages/profile/ProfileLayout";
import ProfileInfo from "./assets/pages/profile/ProfileInfo";
import ProfileOrders from "./assets/pages/profile/ProfileOrders";
import ProductByCategory from "./assets/pages/ProductByCategory/ProductByCategory";
const router=createBrowserRouter([
    {
        path:'/',
        element:<MainLayout/>,
        children:[
          
            {
                path:'/productDetails/:id',
                element:<ProductDetails/>
            },
            {
                path:'/products/category/:categoryId',
                element:<ProductByCategory/>
            },
             {
                element:<ProtectedRouter/>,
                children:[
                    {
                        path:'/cart',
                        element:<Cart/>,   
                    },
                {
                 index:true,
                 element:<Home/>
                },
                {
                 path:'/checkout',
                 element:<Checkout/>
                },
                  {
                 path:'/profile',
                 element:<ProfileLayout/>,
                 children:[
                    {
                        index:true,
                        element:<ProfileInfo/>  
                    },
                    {
                        path:'orders',
                        element:<ProfileOrders/>  
                    }
                 ]
                },
                ]
             }
            
    ]
    },
    {
        element:<AuthLayout/>,
        children:[
            {
                path:'/login',
                element:<Login/>
            },
               {
                path:'/Register',
                element:<Register/>
            },
            {
                path:'/resetPassword',
                element:<ResetPassword/>
            },
            {
                path:'/setNewPassword',
                element:<SetNewPassword/>
            },

        ]
    }
])

export default router