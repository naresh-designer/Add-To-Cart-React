import { createContext, useEffect, useReducer, useState } from "react";
import { apiLink } from "./apiLink";
import reducer from "./Reducer";

const AppContext = createContext()


const AppProvider = ({children}) =>{

    const [product,setProduct] = useState([])
    const [cart, dispatch] = useReducer(reducer,[])

    const fetchData = async(url) => {
        const res = await fetch(url)
        const data = await res.json()

        const showResult = data.results.map(async(curResult)=>{
            const res = await fetch(curResult.url)
            const data = await res.json()
            return data
        })

        const showData = await Promise.all(showResult)
        setProduct(showData);
        
    }

    useEffect(()=>{
        fetchData(apiLink)
    },[])

    return(
        <AppContext.Provider value={{product, cart, dispatch}}>{children}</AppContext.Provider>
    )
}


export{AppProvider,AppContext}