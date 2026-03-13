import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { MdOutlinePlaylistAdd } from "react-icons/md";
import { MdDelete } from "react-icons/md";

import Swal from 'sweetalert2';
import { getAllSongsAPI } from '../services/allAPIs';
import { addPlaylistAPI } from '../services/allAPIs';
import { deleteSongAPI } from '../services/allAPIs';
import { Button, Tooltip } from '@mui/material';
import { Link } from 'react-router-dom';
import Edit from '../components/Edit';

function AllSongs() {

    const [songs, setSongs] = useState([]);

    const [songId, setSongId] = useState('');

    const fetchSongs = async () => {
        const response = await getAllSongsAPI();
        console.log(response.data);
        setSongs(response.data);
    };

     const handleDeleteSong = async (id) => {
      try {
        await deleteSongAPI(id);   
        fetchSongs();               
      } catch (error) {
        console.log(error);
      }
    };

    const handleEditSong = (id) => {
  console.log("Selected Song ID:", id);
  setSongId(id);
};

    const handleAddToPlaylist = async (song) => {
  try {
    const response = await addPlaylistAPI(song);
    console.log(response);

    Swal.fire({
      title: "Added!",
      text: `${song.name} added to playlist`,
      icon: "success"
    });

  } catch (err) {
    console.log(err);
    Swal.fire({
      title: "Error!",
      text: "Could not add to playlist",
      icon: "error"
    });
  }
};

    useEffect(() => {
        fetchSongs();
    }, []);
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
          zIndex: 0,
          top: 0,
          left: 0,
        }}
      >
        <source src="https://www.pexels.com/download/video/8513620/" type="video/mp4" />
      </video>
            <div className='d-flex justify-content-between' >
            <h1 className='text-center text-white mb-5 p-3 rounded' style={{ marginTop: '100px',position: "relative", zIndex: 10,marginLeft:'760px'}}>All Songs</h1>
            <Link to={'/frm'}>
             <Button variant='contained' className='p-3 text-white' style={{ marginTop: '100px',marginRight:'2px',backgroundImage: 'linear-gradient(to right,#000B58,#134686,#134686,#000B58)' }}>Add Song</Button>
             </Link>
            <Link to={'/playlist'}>
             <Button variant='contained' className='p-3 text-white' style={{ marginTop: '100px',marginRight:'20px',backgroundImage: 'linear-gradient(to right,#000B58,#134686,#134686,#000B58)' }}>View Playlist</Button>
             </Link>
             </div>
            <div className='container' style={{ position: "relative", zIndex: 10,marginBottom:'130px' }}>
                <div className='row'>
                {songs.length === 0 ? 
                    <p className='text-white text-center'>No songs available.</p>
                 : 
                    songs.map((song, index) => (
                        <div key={song.id} className='d-flex ms-3 mt-4 rounded p-3 text-white' style={{ backgroundImage: 'linear-gradient(to right,#134686,#134686,#134686,#000B58)', width: '400px' }}>
                            <div>
                                <img src={song.image} width={'80px'} height={'100px'} />
                            </div>
                            <div className='d-flex flex-column justify-content-center ms-3'>
                                <h5 className='text-white'>{song.name}</h5>
                                <h6 className='text-white'>{song.director}</h6>
                                <h6 className='text-white'>{song.artist}</h6>
                                <h6 className='text-white'>Language:{song.language}</h6>
                                <div className='d-flex'>
                                    <Tooltip title="Add to playlist">
                                        <Button onClick={() => handleAddToPlaylist(song)} ><MdOutlinePlaylistAdd className='fs-1 text-success' /></Button>
                                    </Tooltip>    
                                        <Button onClick={()=> handleEditSong(song.id)}><Edit songId={song.id}/></Button>
                                    <Tooltip title="Delete song">
                                        <Button onClick={()=> handleDeleteSong(song.id)} ><MdDelete  className='fs-2 text-danger' /></Button>
                                    </Tooltip>
                                </div>
                            </div>
                        </div>))}
                        </div>
                         
            </div>
        </div>
    )
}

export default AllSongs