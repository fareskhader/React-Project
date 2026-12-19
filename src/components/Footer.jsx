import { Box, IconButton, Menu, MenuItem, Paper, Typography } from "@mui/material";
import React from "react";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

import { Link } from "react-router";
import { Link as MuiLink } from "@mui/material"; 
import SiteLogo from "../assets/Icons/SiteLogo.svg";
import PublicIcon from "@mui/icons-material/Public";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import { red } from "@mui/material/colors";

export default function Footer() {
  return (
    <Box
      sx={{
        display: "grid",
        
        gridTemplateColumns: {
          xs: "repeat(1,1fr)",
          sm: "repeat(2,1fr)",
          md: "repeat(4,1fr)",
        },
        gap: 2,
      }}
    >
      <Box sx={{ padding: 1 }}>
        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <Box
            component="img"
            src={SiteLogo}
            alt="my_icon"
            color="primary"
            sx={{ color: "primary.main", width: 30, height: 30 }}
          />
          <Typography
            variant="h6"
            noWrap
            component={Link}
            to="/"
            href="#app-bar-with-responsive-menu"
            sx={{
              display:"flex",
              fontFamily: "monospace",
              fontWeight: 800,
              fontSize: "30px",
              color: "primary.main",
              textDecoration: "none",
              textTransform: "uppercase",
            }}
          >
            FareoHup
          </Typography>
        </Box>
        <Box component={"p"} sx={{ fontSize: "14px" }}>
          Curating thoughtful essentials with Material simplicity for everyday
          life and workspace. Thoughtful ergonomics and mindful craftsmanship
        </Box>
        <Box sx={{ display: "flex", gap: 1 }}>
          <IconButton
            sx={{ padding: 1, border: 1, borderRadius: 3 }}
            color="primary"
          >
            <PublicIcon />
          </IconButton>

          <IconButton
            sx={{ padding: 1, border: 1, borderRadius: 3 }}
            color="primary"
          >
            <MailOutlinedIcon />
          </IconButton>

          <IconButton
            sx={{ padding: 1, border: 1, borderRadius: 3 }}
            color="primary"
          >
            <ShareOutlinedIcon />
          </IconButton>
        </Box>
      </Box>
      <Box sx={{ display: "flex",flexDirection:'column', gap: 3,padding:2 }} >
        <Typography sx={{ fontWeight: 600 }} component={"h4"}>
          QUICK LINKS
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column",gap:1}}
        >
          <MuiLink component={Link} to={'/'} color="inherit">Home</MuiLink>
         <MuiLink component={Link} to="/cart" color="inherit">Cart</MuiLink>
          <MuiLink component={Link} to="/profile" color="inherit">Profile</MuiLink>
          <MuiLink component={Link} to="/login" color="inherit">Login</MuiLink>
        </Box>
      </Box>
<Box sx={{ display: "flex",flexDirection:'column', gap: 3,padding:2 }} >
        <Typography sx={{ fontWeight: 600 }} component={"h4"}>
         CUSTOMER CARE
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column",gap:1}}
        >
          <MuiLink component={Link} to={'/'} color="inherit">Orders</MuiLink>
         <MuiLink component={Link} to="/cart" color="inherit">
          
                  <AccountCircleIcon sx={{width:'150'}}/>
              
         </MuiLink>
          <MuiLink component={Link} to="/" color="inherit">Help & FAQs</MuiLink>
          <MuiLink component={Link} to="/" color="inherit">Shipping Policy</MuiLink>
        </Box>
      </Box>     
        <Box sx={{ display: "flex",flexDirection:'column', gap: 3,padding:2 }} >
        <Typography sx={{ fontWeight: 600 }} component={"h4"}>
      ACCOUNT & LEGAL
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column",gap:1}}
        >
          <MuiLink component={Link} to={'/login'} color="inherit">Login</MuiLink>
         <MuiLink component={Link} to="/register" color="inherit">Register</MuiLink>
          <MuiLink component={Link} to="/" color="inherit">Terms of Service</MuiLink>
          <MuiLink component={Link} to="/" color="inherit">Privacy Policy</MuiLink>
        </Box>
      </Box>
    </Box>
  );
}
