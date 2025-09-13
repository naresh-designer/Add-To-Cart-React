import React, { useContext } from 'react'
import { AppContext } from './Context'
import { NavLink } from 'react-router-dom'

const CartData = ({curElm}) => {
    const{dispatch}=useContext(AppContext)
  return (
    <>
    <h2>{curElm.name}</h2>
    <button onClick={()=>dispatch({type:'REMOVE', productELm:curElm})}>Remove</button>
    <NavLink to={`/product_detail/${curElm.id}`}>Details</NavLink>
    </>
  )
}

export default CartData