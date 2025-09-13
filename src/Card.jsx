import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { AppContext } from './Context'

const Card = ({curProduct}) => {
    const {dispatch} = useContext(AppContext)
  return (
    <>
    <div className="card__container">
        <h2>{curProduct.name}</h2>
        <button onClick={()=>dispatch({type:'ADD_CART', curProduct:curProduct})}>Add Cart</button>
        <NavLink to={`/product_detail/${curProduct.id}`}>Detail</NavLink>
    </div>
    </>
  )
}

export default Card