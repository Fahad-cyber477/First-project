import React,{useReducer} from 'react'

const UseReducer = () => {


    // const [count, setCount] = useState(10);

    // console.log(count);

    const initialState = 0;
    
    const reducer = (state, action) => {

      if( action.type === "Increment"){
        return state + 1
      };

      if(action.type === "Decrement"){
        return state - 1
      };

      console.log("hello from function",state, action);
      
      
      // console.log(state, action);

    }
    
    
    
    
    const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <div>

        <h1>{state}</h1>
        <button onClick={ () => dispatch({type:"Increment"})}>Increment</button>
        <button onClick={ () => dispatch ({type:"Decrement"})}>Decrement</button>
      
    </div>
  )
}

export default UseReducer


