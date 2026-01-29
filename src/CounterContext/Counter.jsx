import {createContext, useState} from "react";

export const CounterContext = createContext ();

export const CounterProvider = (props) => {

    const [ data, setData] = useState ([]);



    return (
        <CounterContext.Provider value={{data, setData}}>
            {props.children}
        </CounterContext.Provider>
    )
}