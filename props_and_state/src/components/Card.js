import React from 'react'
import './Card.css'

function Card(props) {
  return (
    <div className='card'>
        <img src={`${props.Image}`} alt=''/>
        <h1>Product Name: {props.productName}</h1>
        <h2>Product Price: {props.productPrice}</h2>
        <p>Product Des: {props.productDes}</p>
    </div>
  )
}

export default Card