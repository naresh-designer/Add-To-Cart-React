import React, { useContext } from 'react'
import { AppContext } from './Context'
import CartData from './CartData'

const Cart = () => {
    const{cart}=useContext(AppContext)
  return (
    <>
    {
        cart.map((curElm)=>{
            return(
                <CartData key={curElm.id} curElm={curElm}/>
            )
        })
    }
    </>
  )
}

export default Cart