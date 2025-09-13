import React, { useContext } from 'react'
import { navData } from './navData'
import { NavLink } from 'react-router-dom'
import { AppContext } from './Context'

const Nav = () => {
  const{cart}=useContext(AppContext)
  return (
    <>
    <header>
    <ul>
        {
            navData.map((curNav)=>{
                return(
                    <li key={curNav.id}><NavLink to={curNav.path}>{curNav.name}</NavLink></li>
                )
            })
        }
    </ul>
    <NavLink to='/cart'><div className={cart.length > 0 ? 'circle_cart active' : 'circle_cart'}>{cart.length}</div></NavLink>
    </header>
    </>
  )
}

export default Nav