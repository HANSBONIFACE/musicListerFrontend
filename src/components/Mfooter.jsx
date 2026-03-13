import React from 'react'
import { styled } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';;
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  alignItems: 'flex-start',
  paddingTop: theme.spacing(1),
  paddingBottom: theme.spacing(2),
  // Override media queries injected by theme.mixins.toolbar
  '@media all': {
    minHeight: 128,
  },
}));

function Mfooter() {
 const pages = ['PARTNERS', 'ABOUT', 'CONTACT' ];
const source =['/partners','/about','/contact']
const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };
  return (
    <div style={{ position: "relative", zIndex: 10 }} >
         <Box sx={{ flexGrow: 1}}>
      <AppBar position="static" sx={{position: 'fixed', zIndex:2,
    bottom: 0,
    left: 0, backgroundImage: 'linear-gradient(to right,#134686,#000B58)',}}>
        <StyledToolbar>
          <div className='d-flex'>
            <div className='d-flex'>
          <img src="https://www.freepnglogos.com/uploads/music-logo-round-play-png-29.png" width={'100px'} alt="" />
          <Typography className='mt-4 text-black'
            variant="h6"
            noWrap
            component="a"
            href="#app-bar-with-responsive-menu"
            sx={{
              display: { xs: 'none', md: 'flex' },
              fontFamily: 'monospace',
              fontWeight: 300,
              letterSpacing: '.3rem',
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            <span className='fs-4 fw-bold text-white' style={{ fontFamily: 'Great Vibes, cursive' }}>M</span>
  <span className='fs-4 fw-bold text-white' style={{ fontFamily: 'Great Vibes, cursive', }}>Lister</span>
          </Typography>

  


          </div>
          </div>
<p className="flex-grow-1 mt-5 fs-4 text-white text-center">
    © {new Date().getFullYear()} M-LISTER — All Rights Reserved.
  </p>
        </StyledToolbar>
        

      </AppBar>
    </Box>
    </div>
  )
}

export default Mfooter