import { React, useState } from 'react'
import PizzaCard from '../components/PizzaCard'
import Pizza from '../components/data/Pizza'

function Home() {
    return (
        <>

            <div id="home-page">
                <div id="home-title">
                    <p id='tagline'>Our Pizzas</p>
                    <p id='compliment'>Freshly baked, just for you</p>
                </div>
                <div id="pizza-list">
                    {
                        Pizza.map((val) => {
                            console.log(val.description)
                            return <PizzaCard key={val.id} pizza={val} />
                        })
                    }
                </div>
            </div>
        </>
    )
}
export default Home