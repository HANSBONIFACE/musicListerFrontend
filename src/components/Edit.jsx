import React, { useEffect, useState } from 'react'
import { FaEdit } from "react-icons/fa";
import Box from '@mui/material/Box';
import { Button, TextField, Tooltip } from '@mui/material';
import Modal from '@mui/material/Modal';
import { updateSongAPI } from '../services/allAPIs';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

function Edit({songId}) {

 const [open, setOpen] = React.useState(false);
 

 const [songData,setSongData] = useState({
    id:'',
    image:'',
    name:'',
    director:'',
    artist:'',
    language:''
 })

 console.log(songData);
 
 
  const handleOpen = async() =>{ setOpen(true)
    const response = await fetch(`http://localhost:3000/allsongs/${songId}`);
  const data = await response.json();
  setSongData(data);
  // console.log(data);
  
  };


  const handleClose = () => setOpen(false);

 const handleUpdate = async () => {
  try {
    const response = await updateSongAPI(songId, songData);
    console.log(response);
  } 
  catch (error) {
    console.error(error);
  }
}



  return(
  <div>
      <Tooltip title="Edit song">
             <Button onClick={handleOpen}><FaEdit className='fs-2 text-warning' /></Button>
      </Tooltip>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
         <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' },width:'500px', height:'550px' , padding:'50px',backgroundImage: 'linear-gradient(to right,#134686,#134686,#000B58)' }}
      noValidate
      autoComplete="off"
      className='d-flex flex-column rounded'
    >
      <h1>ADD YOUR MUSIC</h1>
      <TextField id="outlined-basic" placeholder='Image' onChange={(e)=>setSongData({...songData,image: e.target.value})} value={songData.image} variant="outlined" />
      <TextField id="outlined-basic" placeholder='Name' onChange={(e)=>setSongData({...songData,name: e.target.value})}  value={songData.name} variant="outlined" />
      <TextField id="outlined-basic" placeholder='Music Director' onChange={(e)=>setSongData({...songData,director: e.target.value})}  value={songData.director}  variant="outlined" />
      <TextField id="outlined-basic" placeholder='Artist' onChange={(e)=>setSongData({...songData,artist: e.target.value})} value={songData.artist}  variant="outlined" />
      <TextField id="outlined-basic" placeholder='Language' onChange={(e)=>setSongData({...songData,language: e.target.value})} value={songData.language} variant="outlined" />
        <Button variant='contained' onClick={handleUpdate} >UPDATE</Button>
    </Box>
      </Modal>
    </div>
  )
}

export default Edit