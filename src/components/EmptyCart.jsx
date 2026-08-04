import React from 'react'
import { Link } from 'react-router'
import { useState } from 'react'

function EmptyCart() {
    const [items, useItems] = useState(0)
    if (items === 0) {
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
export default EmptyCart