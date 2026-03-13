import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Swal from 'sweetalert2';
import { useNavigate } from "react-router-dom";
import { Link } from 'react-router-dom';

const bull = (
  <Box
    component="span"
    sx={{ display: 'inline-block', mx: '2px', transform: 'scale(0.8)' }}
  >
    •
  </Box>)
  


function ULogin({setEmail}) {
  const navigate = useNavigate();

  const [showRegister, setShowRegister] = useState(false)

// REGISTER states
const [regName, setRegName] = useState("");
const [regEmail, setRegEmail] = useState("");
const [regPassword, setRegPassword] = useState("");

// LOGIN states
const [logEmail, setLogEmail] = useState("");
const [logPassword, setLogPassword] = useState("");

const handleRegister = () => {
  if (!regName || !regEmail || !regPassword) {
    alert("Please fill all fields");
    return;
  }

  const existingUser = localStorage.getItem(regEmail);

  if (existingUser) {
    Swal.fire({
      icon: "error",
      title: "Email Already Exists",
      text: "This email is already registered. Try logging in."
    });
    return;
  }

  const user = {
    name: regName,
    email: regEmail,
    password: regPassword,
  };

  localStorage.setItem(user.email, JSON.stringify(user));
  Swal.fire({
        title: "Registration Successfull!",
        text: "You can now login!",
        icon: "success",
        confirmButtonText: 'OK'
      });

  setShowRegister(false);
};

  const handleLogin = () => {
  const storedUser = JSON.parse(localStorage.getItem(logEmail));

  if (!storedUser) {
    alert("No user found! Please register first.");
    return;
  }

  if (logEmail === storedUser.email && logPassword === storedUser.password) {
    Swal.fire({
        title: "Login Successfull!",
        text: "You can now continue!",
        icon: "success",
        confirmButtonText: 'OK'
      });
      setEmail(logEmail)
    navigate("/home");  // Redirect to home
  } else {
    alert("Invalid email or password");
  }
};

  return (
    
    <div className='d-flex justify-content-center mt-5'>
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: "fixed",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: -1,
          top: 0,
          left: 0,
        }}
      >
        <source src="https://www.pexels.com/download/video/34743482/" type="video/mp4" />
      </video>
    <div className='w-1/2 me-5 mt-5' style={{marginBottom:'150px'}}>
    <Card className='d-flex justify-content-center mt-5' sx={{ width:'600px', height:'400px' , padding:'50px',backgroundImage: 'linear-gradient(to right,#000B58,#134686)'}}>
       <img src="https://png.pngtree.com/png-vector/20240719/ourmid/pngtree-music-band-artists-performing-song-concert-png-image_12982870.png" width={'330px'} alt="" />
    </Card>
    </div>
    <div className='w-1/2'>

      {/* ---------------- LOGIN ---------------- */}
      {!showRegister && (
        <div id="login" className='d-flex justify-content-center mt-5'>
          <Card className='mt-5' sx={{ width:'600px', height:'400px' , padding:'50px',backgroundImage: 'linear-gradient(to right,#134686,#000B58)' }}>
            <div className='d-flex flex-column justify-content-center'>
              <h2 className='text-center text-white'>LOGIN HERE</h2>
              <br />

              <TextField required label="Email" onChange={(e)=>setLogEmail(e.target.value)} variant="filled" />
              <br />
              <TextField required type='password' label="Password" onChange={(e)=>setLogPassword(e.target.value)} variant="filled" />
              <br />
              <Button variant='contained' className='text-white' onClick={handleLogin}>Login</Button>
            </div>

            <br />
            <div className='d-flex justify-content-center'>
              <h5 className='text-white'>
                Not registered?{" "}
                <span
                  style={{ cursor: "pointer", color: "#53CBF3" }}
                  onClick={() => setShowRegister(true)}
                >
                  Register Now
                </span>
              </h5>
            </div>
          </Card>
        </div>
      )}

      {/* ---------------- REGISTER ---------------- */}
      {showRegister && (
        <div id="register" className='d-flex justify-content-center mt-5'>
          <Card className='mt-4' sx={{ width:'600px', height:'450px' , paddingRight:'50px',paddingTop:'30px', paddingLeft:'50px' ,backgroundImage: 'linear-gradient(to right,#134686,#000B58)'}}>
            <div className='d-flex flex-column justify-content-center'>
              <h2 className='text-center text-white'>REGISTER HERE</h2>
              <br />

              <TextField required label="Name" onChange={(e)=>setRegName(e.target.value)} variant="filled" />
              <br />
              <TextField required label="Email" onChange={(e)=>setRegEmail(e.target.value)} variant="filled" />
              <br />
              <TextField required type='password' label="Password" onChange={(e)=>setRegPassword(e.target.value)} variant="filled" />
              <br />
              <Button variant='contained' className='text-white' onClick={handleRegister}>Register</Button>
            </div>

            <br />
            <div className='d-flex justify-content-center'>
              <h5 className='text-white'>
                Already registered?{" "}
                <span
                  style={{ cursor: "pointer", color: "#53CBF3" }}
                  onClick={() => setShowRegister(false)}
                >
                  Login Here
                </span>
              </h5>
            </div>
          </Card>
        </div>
      )}

    </div>
    </div>
  )
}

export default ULogin