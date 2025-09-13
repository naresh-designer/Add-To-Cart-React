const reducer = (state,action) =>{
    switch(action.type){
        case'ADD_CART':
        return [...state, action.curProduct]

        case'REMOVE':
        return state.filter((curFilter)=> curFilter.id !== action.productELm.id)

        default:
            return state
    }
}

export default reducer