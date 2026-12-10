import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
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
  return (
    <>
      <AppBar position="static" sx={{ 
        bgcolor: "background.paper",
       
      
        }}>
        
        <Toolbar variant="h6"  color="text">
        <Box sx={{display:'flex',alignItems:'center', gap:1}}>
          <Box sx={{display:'flex',alignItems:'center', gap:1}} >
        <Box component="img" src={SiteLogo} alt="my icon" color="primary" sx={{color:'primary.main', width: 24, height: 24 }} />   
        <Typography
            variant="h6"
            noWrap
            component={Link}
            to="/"
            href="#app-bar-with-responsive-menu"
            sx={
              {
             ...navlogoSx,
              display: { xs: "none", md: "flex" },
              fontFamily: "monospace",
              fontWeight: 800,
              color: "primary.main",
              textDecoration: "none",
              textTransform:'uppercase'
            }}
          >
           FareoHup
          </Typography>
            </Box>
            <Button component={Link} to="/" sx={navItemSx}>
              {t('nav.home')}
            </Button>
            {token ? (
              <>
                <Button component={Link} onClick={Logout} sx={navItemSx}>
                  {t('nav.logout')}
                </Button>
               
              </>
            ) : (
              <>
                {" "}
                <Button component={Link} to="/login" sx={navItemSx}>
                  {t('nav.login')}
                </Button>
                <Button component={Link} to="/register" sx={navItemSx}>
                  {t('nav.register')}  
                </Button>
                 
              </>
            )}
            
          </Box>
          
          <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'flex-end' }}>
            <Tooltip >
               <IconButton component={Link} to="/cart" color="primary" sx={navItemSx}>
                  <ShoppingCartIcon/>
                </IconButton>
              <IconButton sx={navItemSx} title={mode === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"} onClick={toggleMode} color="inherit" sx={{color: "text.primary"}}>
                {mode === "light" ? <ModeNightIcon color="primary" /> : <LightModeIcon />}
              </IconButton>
            </Tooltip>
            <Tooltip sx={{fontSize:"16px"}} title={language === "en" ? "Switch to Arabic" : "Switch to English"}>
              <IconButton onClick={toggleLanguage} sx={{color:'primary.main',fontSize:'16px',navItemSx}}>
                {language === "en" ? "العربية" : "English"}
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>
    </>
  );
}
