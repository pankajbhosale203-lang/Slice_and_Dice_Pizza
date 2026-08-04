import React from 'react'
import { Link } from "react-router";

function Navbar() {
    return (
        <>
            <nav className='navbar'>
                <Link to={'/'} className='brand-name'>🍕Slice & Dice</Link>
                <Link to={'/cart'} className='cart'>Cart</Link>
            </nav>
        </>
    )
}

export default Navbar