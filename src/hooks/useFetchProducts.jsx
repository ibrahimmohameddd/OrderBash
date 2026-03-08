import { useReducer, useEffect } from "react";

const initialState = {
    products: [],
    loading: false,
    error: null,
    searchQuery: ""
}

function useFetchProducts() {

    const [state, dispatch] = useReducer((prevState, action) => {
        switch (action.type) {
            case 'SET_LOADING':
                return { ...prevState, loading: action.payload };
            case 'SET_PRODUCTS':
                return { ...prevState, products: action.payload };
            case 'SET_ERROR':
                return { ...prevState, error: action.payload };
            case 'SET_SEARCH':
                return { ...prevState, searchQuery: action.payload };
            default:
                return prevState;
        }
    }, initialState);

    useEffect (() => {
        dispatch({type: 'SET_LOADING', payload: true });
        fetch('https://fakestoreapi.com/products')
        .then(res => res.json())
        .then(data => {
            dispatch({ type: 'SET_PRODUCTS', payload: data });
            dispatch({ type: 'SET_LOADING', payload: false });
        })
        .catch(err => {
            console.error('Error fetching products:', err)
            dispatch({ type: 'SET_LOADING', payload: false });
            dispatch({type: 'SET_ERROR', payload: err.message });
        })
    }, [])

    return {state, dispatch};
}

export { useFetchProducts }