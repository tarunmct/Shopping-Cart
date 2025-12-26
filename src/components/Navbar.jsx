import React from 'react'
import { TiShoppingCart } from "react-icons/ti";


const Navbar = ({search, setSearch, cartItems, setIsCartOpen}) => {

  const totalItems = cartItems.reduce((sum, item)=>sum+item.quantity, 0);
  return (
    <nav className='bg-emerald-800 p-4 shadow-md'>
        <div className='max-w-7xl mx-auto flex justify-between items-center'>
            <h1 className='text-white text-2xl font-normal'>Smartphone Store</h1>
            <input  value={search} onChange={(e)=>setSearch(e.target.value)} type="text" placeholder='Search for smartphones, brands, colors...' className='p-3 text-base rounded-md bg-white
            w-1/2 focus:outline-none' />
        <button className='relative text-white text-3xl'
        onClick={()=>setIsCartOpen((prev)=>!prev)}><TiShoppingCart />
        {totalItems>0 && <span className='absolute top-0 right-0 bg-red-500 text-white text-sm rounded-full w-5 h-5 flex items-center justify-center'>{totalItems}</span>}</button>
        </div>
    </nav>
  )
}

export default Navbar
