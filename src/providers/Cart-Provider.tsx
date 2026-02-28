"use client"
import { getLoggedUserCart } from '@/actions/cart.Actions'
import { CartI } from '@/interface/cart'
import React, { createContext, useEffect, useState } from 'react'

interface CreateContextI {
    numOfCartItem: number,
    handleCart: () => void
    isLoading: boolean
}

export const cartContext = createContext<CreateContextI>({
    numOfCartItem: 0,
    handleCart: () => { },
     isLoading: false
})

export default function CartContextProvider({ children }: { children: React.ReactNode }) {

    const [numOfCartItem, setNumOfCartItem] = useState(0)
    const [isLoading, setIsLoading] = useState(false)

    async function handleCart() {
        try {
            setIsLoading(true)
            const data: CartI = await getLoggedUserCart()
            const total = data.data.products.reduce((accu, prod) => prod.count + accu, 0)
            setNumOfCartItem(total)
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        handleCart()
    }, [])


    return (
        <cartContext.Provider value={{ numOfCartItem, handleCart, isLoading }}>
            {children}
        </cartContext.Provider>
    )
}
