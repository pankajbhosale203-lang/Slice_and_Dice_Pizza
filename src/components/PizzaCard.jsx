import React from 'react'

function PizzaCard({pizza}) {
    return (
        <>
            <div id="container">
                <div id="img-section">
                    <img src={pizza.image} alt={pizza.name} />
                </div>
                <div id="pizza-info">
                    <p id='pizza-name'>{pizza.name}</p>
                    <p id='description'>{pizza.description}</p>
                    <div id="pizza-foot">
                        <span id='price'>&#8377;{pizza.price}</span>
                        <a href="#" id='add-to-cart'>Add to cart</a>
                    </div>
                </div>
            </div>
        </>
    )
}
export default PizzaCard