import { createContext, useReducer } from "react";

export const CartContext = createContext({
    items: [],
    addItem: (item) => { },
    reomveItem: (id) => { }
});

function cartReducer(state, action) {
    if (action.type === 'ADD_ITEM') {
        const isItemExistIndx = state.items.findIndex((item) => item.id == action.item.id);
        const updatedItems = [...state.items]
        if (isItemExistIndx > -1) {
            const existingItem = updatedItems[isItemExistIndx];
            const updatedItem = {
                ...existingItem,
                quantity: existingItem.quantity + 1
            }
            updatedItems[isItemExistIndx] = updatedItem;
        } else {
            updatedItems.push({ ...action.item, quantity: 1 });
        }
        return {
            ...state,
            items: updatedItems
        }
    }

    if (action.type === 'REMOVE_ITEM') {
        const isItemExistIndx = state.items.findIndex((item) => item.id == action.id);
        const existingItem = state[isItemExistIndx]
        const updatedItems = [...state.items];
        if (existingItem.quantity == 1) {
            updatedItems.splice(isItemExistIndx, 1);
        } else {
            const updatedItem = {
                ...existingItem,
                quantity: existingItem.quantity - 1
            }

            updatedItems[isItemExistIndx] = updatedItem;
        }

        return { ...state, items: updatedItems }
    }

    return state;
}


export function CartContextProvider({ children }) {
    const [cart, dispatchCartAction] = useReducer(cartReducer, { items: [] });

    function addItem(item) {
        dispatchCartAction({ type: 'ADD_ITEM', item })
    }

    function removeItem(id) {
        dispatchCartAction({ type: 'REMOVE_ITEM', id })
    }

    const providerValue = {
        items: cart.items,
        addItem,
        removeItem
    }
    console.log(providerValue)
    return (
        <CartContext.Provider value={providerValue} >
            {children}
        </CartContext.Provider>
    )
}