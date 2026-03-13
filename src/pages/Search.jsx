import React, { useEffect, useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { Button } from '@mui/material';
import { getAllSongsAPI } from '../services/allAPIs';


function Search() {
    const [search,setSearch] = useState('')
    console.log(search);
    

    const [songs, setSongs] = useState([]);

    const filteredSongs = songs.filter((song) =>
  search.trim() !== "" &&
  (song.name.toLowerCase().includes(search.toLowerCase()) ||
    song.language.toLowerCase().includes(search.toLowerCase()))
);
console.log(filteredSongs);

    
     const handleSearch = async () => {
            const response = await getAllSongsAPI();
            console.log(response.data);
            setSongs(response.data);
     }

     useEffect(()=>{
        handleSearch();
     },[]);

  
  return (
    <div>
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
        <source src="https://www.pexels.com/download/video/6944313/" type="video/mp4" />
      </video>
        <div className='d-flex flex-column justify-content-center p-5 rounded' style={{ backgroundImage: 'linear-gradient(to right,#000B58,#134686,#134686,#134686,#000B58)',marginLeft:'50px',marginTop:'100px',width:'1600px'}}>
          <h1 className='text-center text-white'>Search</h1>
          <br />
          <Box
      component="form"
      noValidate
      autoComplete="off"
      className='d-flex justify-content-center'
    >
      <TextField className='bg-white rounded-start' onChange={(e)=>setSearch(e.target.value)} sx={{ width: '800px'  }} id="outlined-basic"  placeholder='🔍 Search by song name or language' variant="outlined" />
    </Box>
          </div>
          <div className='container' style={{ position: "relative", zIndex: 10,marginBottom:'130px' }}>
                <div className='row'>
                  {
   filteredSongs.length === 0 ? 
    <p className="text-white text-center mt-4">No data found.</p>
   : 
    filteredSongs.map((song) => (
      <div
        key={song.id}
        className='d-flex ms-3 mt-4 rounded p-3'
        style={{
          backgroundImage:
            'linear-gradient(to right,#134686,#134686,#134686,#000B58)',
          width: '400px'
        }}
      >
        <div>
          <img src={song.image} width={'80px'} height={'100px'} />
        </div>

        <div className='d-flex flex-column justify-content-center ms-3'>
          <h5 className='text-black'>{song.name}</h5>
          <h6 className='text-black'>{song.director}</h6>
          <h6 className='text-black'>{song.artist}</h6>
          <h6 className='text-black'>Language: {song.language}</h6>
        </div>
      </div>
    ))
  
}

                        </div>
                         
            </div>
    </div>
  )
}

export default Search