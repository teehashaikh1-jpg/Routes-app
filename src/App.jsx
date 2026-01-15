import React from 'react'
import { Routes, Route } from 'react-router-dom'
import About from './assets/About'
import Contact from './assets/Contact'
import Home from './assets/Home'
import Navbar from './assets/Components/Navbar'
import Collection from './assets/Collection'
import Footer from './assets/Footer'
import Product from './assets/Product'
function App() {
  return (
    <div> 
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
         <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/home/collection'element={<Collection />} />
       <Route path='/home/footer' element={<Footer />} />
       <Route path='/about/Product' element={<Product />}></Route>
      </Routes>
      <Footer />
      

    </div>
  )
}

export default App