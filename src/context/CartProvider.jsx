import { useState } from "react";
import CartContext from "./CartContext";

function CartProvider ({ children }) {
    const [cart, setCart] =  useState([])

    const addToCart = item => {
        if (cart.some(prod => prod.id === item.id)) {
            return
        }
        setCart([...cart, item])
    }

    const getQuantity = () => {
        const quantity = cart.map(item => item.count)
        const total = quantity.reduce((acc, current) => acc + current,0)
        return total
    }

    const getTotal = () => {
        const precios = cart.map(item => item.count*item.price)
        const total = precios.reduce((acc, current) => acc + current,0)
        return total
    }
    return (
        <CartContext.Provider value={{ addToCart, getQuantity, cart, getTotal }}>
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider