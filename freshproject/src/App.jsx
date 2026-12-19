import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from "./Project/Jsx/Navbar"
import Home from "./Project/Jsx/Home.jsx"
import Contact from "./Project/Jsx/Contact.jsx"
import Favourite from "./Project/Jsx/Favourite.jsx"
import Display from './Project/Jsx/Display.jsx'
import Error from "./Project/Jsx/Error.jsx"

function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="home" element={<Home/>}>
            <Route path=':categoryname' element={<Display/>} /> 
          
          </Route>
          <Route path="contact" element={<Contact/>} />
          <Route path="favourite" element={<Favourite/>} />
          <Route path='*' element={<Error/>} />

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
