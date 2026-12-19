import './App.css'
import Sidebar from './components/layout/Sidebar'
import Box from '@mui/material/Box'
import { Routes, Route } from 'react-router-dom';
import Dashboard from './components/pages/Dashboard';
import Policies from './components/pages/Policies';
import Settings from './components/pages/Settings';
import Compare from './components/pages/Compare';
import Header from './components/layout/Header';
import React from 'react'
function App() {
    const [isSliderOpen,setIsSliderOpen] = React.useState(true);
    const toggleSlider=()=>{
      setIsSliderOpen((prev)=> !prev)
    }

  return (
    <>
      <Box sx={{ display: 'flex' }}>
        <Sidebar isSliderOpen={isSliderOpen}/>
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Header toggleSlider={toggleSlider}/>
          <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
            <Routes>
              <Route path='/' element={<Dashboard />}></Route>
              <Route path='/policies' element={<Policies />}></Route>
              <Route path='/compare' element={<Compare />}></Route>
              <Route path='/settings' element={<Settings />}></Route>
            </Routes>
          </Box>
        </Box>
      </Box>
    </>
  )
}

export default App
