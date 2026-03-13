
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Mfooter from './components/Mfooter'
import Home from './pages/Home'
import Pnf from './pages/Pnf'
import Contact from './pages/Contact'
import ULogin from './pages/ULogin'
import MForm from './pages/MForm'
import MPreview from './pages/MPreview'
import Partners from './pages/Partners'
import About from './pages/About'
import Frm from './pages/Frm'
import AllSongs from './pages/AllSongs'
import Playlist from './pages/Playlist'
import Edit from './components/Edit'
import Search from './pages/Search'
import { useState } from 'react'

function App() {
  
  const [email,setEmail]=useState('')
  

  return (
    <>
    <Header email={email}/>
      <Routes>
        <Route path='/' element={<ULogin setEmail={setEmail}/>} />
        <Route path='/home' element={<Home/>} />
        <Route path='/partners' element={<Partners/>} />
        <Route path='/playlist' element={<Playlist/>} />
        <Route path='/allsongs' element={<AllSongs/>} />
        <Route path='/edit' element={<Edit/>} />
        <Route path='/frm' element={<Frm/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/mform' element={<MForm/>} />
        <Route path='/search' element={<Search/>} />
        <Route path='/mpreview' element={<MPreview/>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='*' element={<Pnf/>} />
      </Routes>
      <Mfooter/>
    </>
  )
}

export default App
