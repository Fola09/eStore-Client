"use client";

const { createContext, useContext, useState } = require("react");

const ProductContext = createContext()

export const ProductProvider = ({children})=>{
    const [cartItems, setCartItems] = useState([])
    const [customerData, setCustomerData] = useState({})

    const addProductToCart = (newProduct)=>{
        setCartItems((prevProducts)=>[...prevProducts, newProduct])
    }
    const removeProductFromCart = (productId)=>{
        setCartItems((prevProducts)=>prevProducts.filter((product)=>product.id !== productId))
    }
    const increaseQuantity = (productId)=>{
        setCartItems(prevProducts=>prevProducts.map(product=>(
            product.id === productId ? {
                ...product, quantity: product.quantity + 1
            } : product
        )))
    }
    const decreaseQuantity = (productId)=>{
        setCartItems(prevProducts=>prevProducts.map(product=>(
            product.id === productId ? {
                ...product, quantity: product.quantity - 1
            } : product
        )))
    }
    const totalAmount = cartItems.reduce((total, item)=>{
        return total + item.quantity*item.sellPrice
    }, 0)
    return <ProductContext.Provider 
        value={{
            cartItems, 
            setCartItems, 
            addProductToCart, 
            removeProductFromCart,
            increaseQuantity,
            decreaseQuantity, 
            totalAmount,
            setCustomerData, 
            customerData
        }}
        >
            {children}
        </ProductContext.Provider>
}

export const useProductContext = ()=>{
    return useContext(ProductContext)
}