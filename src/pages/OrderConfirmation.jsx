import React from 'react'
import { Link } from 'react-router'

function OrderConfirmation() {
    return (
        <div id='order-confirmation'>
            <div className="tick">&#9989;</div>
            <h1>Order Confirmed!</h1>
            <p id='greeting'>Thank you for your order. Your pizzas are on the way. 🍕</p>
            <Link id='home-btn' to={'/'}>Order More</Link >
        </div>
    )
}
export default OrderConfirmation