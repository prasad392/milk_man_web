import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Products from '../pages/products/products'
import Home from '../components/home/home'
import Working from '../pages/working/working'
import Suppliers from '../pages/suppliers/suppliers'
import Help from '../pages/help/help'
import Register from '../components/register/register'
import Ourmission from '../components/our-mission/our-mission'
// import CategoryList from '../pages/products/categoryList'

function Approutes() {
    return (
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/products' element={<Products/>}/>
            <Route path='/products/:catLabel' element={<Products/>}/>
            <Route path='/how-it-works' element={<Working/>}/>
            <Route path='/suppliers' element={<Suppliers/>}/>
            <Route path='/get-help' element={<Help/>}/>
            <Route path='/register' element={<Register/>}/>
            <Route path='/our-mission' element={<Ourmission/>}/>
        </Routes>
    )
}

export default Approutes
