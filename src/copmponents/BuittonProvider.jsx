import { useContext, useState, useReducer } from "react";
import { ButtonContext } from "./ButtonContect.jsx";

const initialState = {
    counter: 0
}

function reducer (state, action) {
    switch(action.type) {
        case 'handelClick':
            return {
                counter: state.counter + 1
            }

            case 'nullCounter' :
                return{
                    counter: 0
                }
    }
}

export default function ButtonProvider ({children}) {
    const [state, dispatch] = useReducer(reducer, initialState)

    return (
        <>
        <ButtonContext.Provider value={{hundelClick: () => dispatch({type: 'handelClick'}), isCounter: state.counter, setCounter: () => dispatch({type: 'nullCounter'})}}>
            {children}
        </ButtonContext.Provider>
        </>
    )
}