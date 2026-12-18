import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AdbIcon from "@mui/icons-material/Adb";
import { Link,  } from "react-router";
import { useAuthStore } from "../store/useAuthStore";
import UseThemeStore from "../store/UseThemeStore";
import ModeNightIcon from '@mui/icons-material/ModeNight';
import LightModeIcon from '@mui/icons-material/LightMode';
import { UseLanguageStore } from "../store/LanguageStore";
import { useTranslation } from "react-i18next";
import SiteLogo from "../assets/Icons/SiteLogo.svg";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useState } from "react";
import { Menu, MenuItem } from "@mui/material";
export default function Navbar() {
  const token = useAuthStore((state)=>state.token)
  const Logout = useAuthStore((state)=>state.logout)
  const mode = UseThemeStore((state)=>state.mode)
  const toggleMode = UseThemeStore((state)=>state.toggleMode)
  const language = UseLanguageStore((state)=>state.language)
  const toggleLanguage = UseLanguageStore((state)=>state.toggleLanguage)
  const {t} = useTranslation();
  const navItemSx = {
  transition: "transform 0.2s ease, color 0.2s ease",
  "&:hover": {
    transform: "scale(1.4)",
    color: "primary.main",
    bgcolor: "transparent",
  },
  
};

 const navlogoSx = {
  transition: "transform 0.2s ease, color 0.2s ease",
  "&:hover": {
    transform: "scale(1.2)",
    color: "primary.main",
    bgcolor: "transparent",
  },
};

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <>
      <AppBar position="static" sx={{ 
        bgcolor: "background.paper",
        width:'100%',
  
        }}>
        
        <Toolbar variant="h6"  color="text" sx={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <Box sx={{display:'flex',alignItems:'center', gap:1}}>
          <Box sx={{display:'flex',alignItems:'center', gap:1}} >
        <Box component="img" src={SiteLogo} alt="my_icon" color="primary" sx={{color:'primary.main', width: 24, height: 24 }} />   
        <Typography
            variant="h6"
            noWrap
            component={Link}
            to="/"
            href="#app-bar-with-responsive-menu"
            sx = {
            {
             ...navlogoSx,
              display: { xs: "none", md: "flex" },
              fontFamily: "monospace",
              fontWeight: 800,
              color: "primary.main",
              textDecoration: "none",
              textTransform:'uppercase'
            }
               }
          >
           FareoHup
          </Typography>
            </Box>
            <Box sx={{display:'flex',gap:{xs:0,md:1}}}>
            <Button component={Link} to="/" sx={navItemSx}>
              {t('nav.home')}
            </Button>
            {token ? (
              
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Button component={Link} to='\logout' onClick={Logout} sx={navItemSx}>
                  {t('nav.logout')}
                </Button>
               
              </Box>
            ) : (
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                {" "}
                <Button component={Link} to="/login" sx={navItemSx}>
                  {t('nav.login')}
                </Button>
                <Button component={Link} to="/register" sx={navItemSx}>
                  {t('nav.register')}  
                </Button>
                 
              </Box>
            )}
            </Box>
          </Box>
          <Box sx={{display:'flex'}}>
          <Box sx={{display: { xs: "none", md: "flex" } }}>
            <Tooltip sx={{}} >
               <IconButton component={Link} to="/cart" color="primary" sx={navItemSx}>
                  <ShoppingCartIcon/>
                </IconButton>
              
            </Tooltip>
            <Tooltip>
              <IconButton sx={{...navItemSx}} title={mode === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"} onClick={toggleMode} color="inherit">
                {mode === "light" ? <ModeNightIcon color="primary" /> : <LightModeIcon />}
              </IconButton>
            </Tooltip>
            <Tooltip sx={{
          
            }} title={language === "en" ? "Switch to Arabic" : "Switch to English"}>
              <IconButton onClick={toggleLanguage} sx={{color:'primary.main',fontSize:'18px',...navItemSx}}>
                {language === "en" ? "العربية" : "English"}
              </IconButton>
          
            </Tooltip>
            <Tooltip>
            <IconButton component={Link} title={language === "en" ? "go to profile" : "الصفحة الشخصية"}
             to="/profile" color="primary" sx={navItemSx}>
                  <AccountCircleIcon/>
            </IconButton>
            </Tooltip>
          </Box>
          <Box
            id="demo-positioned-button"
        aria-controls={open ? 'demo-positioned-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open}
      
          sx={{display:{xs:'flex',md:'none'},flexDirection:'column'}}>
            <IconButton  onClick={handleClick} sx={{color:'primary.main'}}>
              <MenuIcon/>
            </IconButton>
             <Menu
            
             sx={{display:{xs:'flex',md:'none'},flexDirection:'column'}}
        id="demo-positioned-menu"
        aria-labelledby="demo-positioned-button"
        anchorEl={anchorEl}
        open={open}
        slotProps={
          {
            paper:{
              sx: {
        width: 100,
        mt: 1,
        borderRadius: 2,
        boxShadow: 3,
      },
            }
          }
        }
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        
      >
        <MenuItem>
          <IconButton component={Link} to="/cart" color="primary" sx={navItemSx}>
                  <ShoppingCartIcon/>
                </IconButton></MenuItem>
       <MenuItem>
        <IconButton sx={navItemSx} title={mode === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"} onClick={toggleMode} color="inherit" sx={{color: "text.primary"}}>
                {mode === "light" ? <ModeNightIcon color="primary" /> : <LightModeIcon />}
              </IconButton>
       </MenuItem>
         
         <MenuItem>
          <IconButton onClick={toggleLanguage} sx={{color:'primary.main',fontSize:'16px',navItemSx}}>
                {language === "en" ? "العربية" : "English"}
              </IconButton>
         </MenuItem>
             <MenuItem>
             
            <IconButton component={Link} title={language === "en" ? "go to profile" : "الصفحة الشخصية"}
             to="/profile" color="primary" sx={navItemSx}>
                  <AccountCircleIcon/>
                </IconButton>
             </MenuItem>
      </Menu>
          </Box>
          </Box>
        </Toolbar>
      </AppBar>
    </>
  );
}
