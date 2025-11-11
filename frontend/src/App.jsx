import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect, useState } from 'react'

function App() {
  const [products, setProducts] = useState(null)

  useEffect(()=>{
    fetch('http://localhost:3000/api/products')
    .then(res => res.json())
    .then(result => setProducts(result)
    )
  }, [])

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      {products ? (
        <div>
          <h4>{products.message}</h4>
          <p>Total de productos: {products.count}</p>
          <ul>
            {products.data.map(prod => <li key={prod.id}>{prod.name} ${prod.price}</li>)}
          </ul>
        </div>
      ) : (
        <p>Loading...</p>
      )
    }
     
    </>
  )
}

export default App
