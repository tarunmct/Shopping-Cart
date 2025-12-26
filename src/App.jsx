import React, { useState } from 'react'
import productsData from './products.json'
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ProductCard from './components/ProductCard';
import CartSidebar from './components/CartSidebar';


const App = () => {
  const [search,setSearch] = useState('');
  const [priceRange, setPriceRange] = useState([Math.min(...
    productsData.map((p)=>p.price)), Math.max(...productsData.map((p)=>p.price))]);
  const brands = [...new Set(productsData.map((p)=>p.brand))].sort();
 
  const [cartItems,setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product)=>{
    setCartItems((prev)=>{
      const existingItem = prev.find((item)=>item.id===product.id);
      if(existingItem){
        return prev.map((item)=>item.id===product.id?{...item,quantity:item.quantity+1}:item);
      }
      return [...prev,{...product,quantity:1}];
    });
    setIsCartOpen(true);
  };
  const removeFromCart = (id)=>{
    setCartItems((prev)=>prev.filter((item)=>item.id!==id));
  };
  const updateQuantity = (id, quantity)=>{
    if(quantity <= 0){
      removeFromCart(id);
        
    }else{
      setCartItems((prev)=>prev.map((item)=>item.id===id?{...item,quantity}:item));
    }
  };
  

 
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedRam, setSelectedRam] = useState(null);
  const [selectedStorage, setSelectedStorage] = useState(null);

  /* ------------------------------------------------------------- */
  const filterProducts = productsData.filter((product)=>{
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase())
    || product.brand.toLowerCase().includes(search.toLowerCase())
    || product.color.toLowerCase().includes(search.toLowerCase());

    const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand);
    const matchPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    const matchesRam = selectedRam === null || product.ram === selectedRam;
    const matchesStorage = selectedStorage === null || product.storage === selectedStorage;
    
    return matchesSearch && matchesBrand && matchPrice && matchesRam && matchesStorage;
  })
  /* ------------------------------------------------------------- */


  return (
    <div>
       <Navbar search={search} setSearch={setSearch} cartItems={cartItems} setIsCartOpen={setIsCartOpen}/>
       <div className='flex'>
        <Sidebar selectedBrands={selectedBrands} setSelectedBrands={setSelectedBrands} brands={brands} priceRange={priceRange}
        setPriceRange={setPriceRange} selectedRam={selectedRam} setSelectedRam={setSelectedRam} selectedStorage={selectedStorage} setSelectedStorage={setSelectedStorage}/>
        <div className='flex-1  bg-emerald-50'>
        {/*<div className="p-4">
        <p>{JSON.stringify(selectedBrands)}</p>
        <p>{JSON.stringify(priceRange)}</p>
        <p>{selectedRam}</p>
        <p>{selectedStorage}</p>
        <p>{search}</p>
  </div>*/}
        <div className="max-w-7xl mx-auto">
          <h2 className='text-2xl font-bold p-4 text-emerald-900'>Products ({filterProducts.length})</h2>
          {filterProducts.length==0?(<p className='text-center text-gray-600'>No products Found</p>):(  
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
           {filterProducts.map((product)=>(
            <ProductCard key={product.id} product={product} addToCart={addToCart}/>
            ))}
          </div>
          )}
        </div>
        </div>
        <CartSidebar cartItems={cartItems} isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} updateQuantity={updateQuantity} removeFromCart={removeFromCart}/>
       </div>
    </div>
  )
}

export default App

