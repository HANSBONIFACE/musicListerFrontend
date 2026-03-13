import React, { useEffect, useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Swal from 'sweetalert2';
import { addSongsAPI } from '../services/allAPIs';

function MForm({formData,setFormData}) {
  console.log(formData);
  
const {image,director,name,artist,language,song}=formData
// ADD SONGS TO API
const handleAddSongs = async () => {
  try{
    const response = await addSongsAPI(formData);
    console.log(response);

    Swal.fire({
      title: "Song Added!",
      text: "Your song has been added successfully!",
      icon: "success",
      confirmButtonText: 'OK'
    });
    document.getElementById('img').value = '';
    document.getElementById('nam').value = '';
    document.getElementById('direct').value = '';
    document.getElementById('artst').value = '';
    document.getElementById('lang').value = '';
    document.getElementById('sng').value = '';

    setFormData({
        image: "",
        name: "",
        director: "",
        artist: "",
        language: "",
        song: ""
      });

    }
    catch(err){
      console.log("Error"+err);

      Swal.fire({
      title: "Error!",
      text: "Do you Want to continue!",
      icon: "error",
      confirmButtonText: 'OK'
    });
    }
  };


  return (
    <div>
      <div className='me-5 mb-20'>
         <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' },width:'500px', height:'620px' , padding:'50px',backgroundImage: 'linear-gradient(to right,#134686,#134686,#000B58)' }}
      noValidate
      autoComplete="off"
      className='d-flex flex-column rounded'
    >
      <h1 className='text-white'>ADD YOUR MUSIC</h1>
      <TextField id="img" label="Image" className='text-white' onChange={(e)=>setFormData({...formData,image:e.target.value})} variant="outlined" />
      <TextField id="nam" label="Name" className='text-white' onChange={(e)=>setFormData({...formData,name:e.target.value})} variant="outlined" />
      <TextField id="direct" label="Music Director" className='text-white' onChange={(e)=>setFormData({...formData,director:e.target.value})} variant="outlined" />
      <TextField id="artst" label="Artist" className='text-white' onChange={(e)=>setFormData({...formData,artist:e.target.value})} variant="outlined" />
      <TextField id="lang" label="Language" className='text-white' onChange={(e)=>setFormData({...formData,language:e.target.value})} variant="outlined" />
        <TextField id="sng" label="Song" className='text-white' onChange={(e)=>setFormData({...formData,song:e.target.value})} variant="outlined" />
        <Button variant='contained' className='text-white' onClick={handleAddSongs}>ADD SONG</Button>
    </Box>
      </div>
    </div>
  )
}

export default MForm