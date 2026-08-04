import React from 'react'
import { useSelector } from "react-redux";
import { Link } from "react-router";

function Cart() {
    const items = useSelector((state) => state.cart.items)
    if (items.length === 0) {
        return (
            <div>
                <p id='cart-heading'>Your Cart</p>
                <div className='empty-cart'>
                    <p id='cart-status'>Your cart is empty. 🍕</p>
                    <Link id='home-btn' to={'/'}>Browse Pizzas</Link >
                </div>
            </div>
        )
    }
}
export default Cart