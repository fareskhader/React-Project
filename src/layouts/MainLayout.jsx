import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Outlet } from 'react-router'
import { Container } from '@mui/material'

export default function MainLayout() {

  

  return (
    <>
    <Navbar/>
    <Outlet/>
        <Container>

    <Footer/>
    
    </Container>
    </>
  )
}
