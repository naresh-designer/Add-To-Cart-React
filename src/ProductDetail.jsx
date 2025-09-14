import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { AppContext } from './Context'
import StarRating from './StarRating'

const ProductDetail = () => {
    const{product}=useContext(AppContext)
    const{id}=useParams()
  return (
    <>
    {
        product.map((curElm)=>{
            if(curElm.id == id){
                return(
                <div key={curElm.id}>
                    <img src={curElm.sprites.other.dream_world.front_default} alt={curElm.name}/>
                    <h2>Name: {curElm.name}</h2>
                    <h2>Height: {curElm.height}</h2>
                    <h2>Weight: {curElm.weight}</h2>
                    <h2>Type: {curElm.types.map((type)=> type.type.name).join(', ')} </h2>
                    <h2>Abilities: {curElm.abilities.map((curAbilities)=> curAbilities.ability.name).join(', ')}</h2>
                    <StarRating/>
                </div>
            )
            }
            
        })
    }
    </>
  )
}

export default ProductDetail