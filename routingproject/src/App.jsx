import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./FirstRouting/Navbar"
import Home from "./FirstRouting/Home"
import About from "./FirstRouting/About"
import Products from "./FirstRouting/Products"
import Footer from "./FirstRouting/Footer"
import Cart from "./FirstRouting/Cart"
import Error from "./FirstRouting/Error"
import DisplayProducts from "./FirstRouting/DisplayProducts"
import './FirstRouting/Navbar.css';
import { useState,useEffect } from "react"
import { ErrorBoundary } from 'react-error-boundary'
import FallbackComponent from "./FirstRouting/FallbackComponent"

function App() {

  const [cart, setCart] = useState([]);
  // console.log(cart);
  
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  },[cart]);

  return (
    <>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path="/home" element={<Home/>} />
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/products" element={<Products/>}>
          
              <Route index element={
                <ErrorBoundary fallback={<FallbackComponent/>}>
                  <DisplayProducts cart={cart} setCart={setCart}/>
                </ErrorBoundary>
              } />
          
              <Route path=":categoryname" element={
                <ErrorBoundary fallback={<FallbackComponent/>}>
                  <DisplayProducts cart={cart} setCart={setCart}/>
                </ErrorBoundary>
              } />

          
          </Route>
          <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />}></Route>
          <Route path="*" element={<Error/>} />
        </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App
