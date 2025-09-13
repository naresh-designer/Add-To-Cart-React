import React from 'react'
import { BrowserRouter, Router, Route, Routes } from 'react-router-dom'
import Products from './Products'
import Nav from './Nav'
import ProductDetail from './ProductDetail'
import Cart from './Cart'

const App = () => {
  return (
    <>
    <BrowserRouter>
    <Nav/>
    <Routes>
      <Route path='/' element={<Products/>}></Route>
      <Route path='/product_detail/:id' element={<ProductDetail/>}></Route>
      <Route path='/cart' element={<Cart/>}></Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App