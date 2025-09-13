import { useContext } from "react"
import { AppContext } from "./Context"
import Card from "./Card";


const Products = () => {
  
  const{product}=useContext(AppContext)

  return (
    <>
    <h2>Products</h2>
    <div className="card">
        {
            product.map((curProduct)=>{
                return(
                    <Card key={curProduct.id} curProduct={curProduct}/>
                )
            })
        }
    </div>
    </>
  )
}

export default Products