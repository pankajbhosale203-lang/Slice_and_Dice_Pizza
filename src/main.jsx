import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from "react-router";
import Cart from './pages/Cart';
import Home from './pages/Home';
import Navbar from './Navbar';
import Pizzacard from './components/PizzaCard';
import "./index.css"
import EmptyCart from './components/EmptyCart';
import OrderConfirmation from './pages/OrderConfirmation';
import { Provider } from 'react-redux'
import { store } from './app/Store';

// import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <Provider store={store} >

    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
      </Routes>
    </BrowserRouter>
    </Provider>
  </StrictMode>,
)
