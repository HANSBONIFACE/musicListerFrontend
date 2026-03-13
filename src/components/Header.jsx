import React, { useEffect, useState } from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import { Link } from 'react-router-dom';


const pages = ['PARTNERS', 'ABOUT', 'CONTACT' ];
const source =['/partners','/about','/contact']
const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];

function Header({email}) {
     const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [ename,setEName] = useState('')

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };
  
   useEffect(() => {
    if (email) {
      const loguser = JSON.parse(localStorage.getItem(email));
      if (loguser) {
        setEName(loguser.name);
      }
    }
  }, [email]);

  return (
    <div>
        
        <AppBar sx={{backgroundImage: 'linear-gradient(to right,#134686,#000B58)'}} position="fixed">
      <Container  maxWidth="xl">
        <Toolbar  disableGutters>
          <img src="https://www.freepnglogos.com/uploads/music-logo-round-play-png-29.png" width={'100px'} alt="" />
          <Typography
            variant="h6"
            noWrap
            component="a"
            href="#app-bar-with-responsive-menu"
            sx={{
              mr: 2,
              display: { xs: 'none', md: 'flex' },
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.3rem',
              color: 'black',
              textDecoration: 'none',
            }}
          >
            <span className='fw-bold text-white' style={{ fontFamily: 'Great Vibes, cursive' }}>M</span>
  <span className='fw-bold text-white' style={{ fontFamily: 'Great Vibes, cursive', }}>Lister</span>
          </Typography>

          <Box  sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' },marginLeft:'100px' }}>
            {pages.map((page, index) => (
    <Link
      key={page}
      to={source[index]} // match page with corresponding source
      style={{ textDecoration: 'none' }}
    >
      <Button
        onClick={handleCloseNavMenu}
        sx={{ my: 2, color: 'white', display: 'block', marginRight: '40px' }}
      >
        {page}
      </Button>
    </Link>
  ))}
          </Box>
          <Box sx={{ flexGrow: 0 }}>
            <Tooltip title="Open settings">
              <Link to={'/'}>
              <Button className='me-2'>
                Login
              </Button>
              </Link>
                 {ename && <h1>Hi, {ename}</h1>}
            </Tooltip>
            <Menu
              sx={{ mt: '45px' }}
              id="menu-appbar"
              anchorEl={anchorElUser}
              anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              open={Boolean(anchorElUser)}
              onClose={handleCloseUserMenu}
            >
              {settings.map((setting) => (
                <MenuItem key={setting} onClick={handleCloseUserMenu}>
                  <Typography sx={{ textAlign: 'center' }}>{setting}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
    </div>
  )
}

export default Header
