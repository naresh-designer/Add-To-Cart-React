import React, { useState } from 'react'

const StarRating = () => {
    const[sRating,setSRating]=useState()

    const handleStar=(index)=>{
        setSRating(index + 1)
        
    }

  return (
    <>
    <ul className='star'>
    {
        new Array(5).fill(0).map((_,index)=>{
            return(
                <li className={sRating > index ? 'active' : ''} onClick={()=>handleStar(index)}> &#9733;</li>
            )
        })
    }
    {
        sRating > 0 ? <li>Show Ratng: {sRating}</li> : ''
    }
    </ul>
    
    </>
  )
}

export default StarRating