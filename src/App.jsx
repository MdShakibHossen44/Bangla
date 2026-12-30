
import './App.css'

import { Routes, Route } from 'react-router-dom'
import RootLayout from './layout/RootLayout'
import Home from './pages/Home'
import About from './pages/About'
import Error from './pages/Error'
import Skill from './pages/Skill'



function App() {


  return (
    <>
<Routes>
    <Route path="/" element={<RootLayout />} >
         <Route index element={<Home />} />
         <Route path="about" element={<About />} />
         <Route path="skill" element={<Skill />} />
          <Route path="*" element={<Error />} />    
    </Route>
</Routes>
    </>
  )
}

export default App
