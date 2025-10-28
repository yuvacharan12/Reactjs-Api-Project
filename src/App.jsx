import React,{useState,useEffect} from 'react'
import './App.css'
import axios,{Axios} from 'axios';
const App = () => {
  const[products,setProducts]=useState([]);
  const [visibleCount, setVisibleCount] = useState(10);
  const[error,setError]=useState("");
  useEffect(()=>{
    const fetchProducts =async() => {
    try{
      const response = await axios.get('https://fakestoreapi.com/products');
      setProducts(response.data);
    }catch(err){
      setError("Error fetching products");
    }
  }
  fetchProducts();
  },[]);
  const showMore = () =>{
    setVisibleCount((prevCount) => prevCount + 10);
  }
  const visibleProducts=products.slice(0,visibleCount); 
  return (
    <div className='main'>
      <h1 className='main-head'>React Shop</h1>
      {error && <p className='error'>{error}</p>}
      <div className='product-container'>
        {visibleProducts.map((product)=>(
          <div className='product-card' key={product.id}>
            <img src={product.image} alt={product.title} className='product-image'/>
            <h2>{product.title}</h2>
            <p className='category'>{product.category}</p>
            <p className='price'>${product.price}</p>
          </div>
        ))}
      </div>
      {visibleCount < products.length && (
        <button className='load-more' onClick={showMore}>Load More</button>
      )}
    </div>
  )
}

export default App