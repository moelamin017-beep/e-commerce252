"use client"
import { addToCart } from '@/actions/cart.Actions';
import { Button } from '../ui/button'
import { ShoppingCart } from 'lucide-react';
import { useContext, useState } from 'react';
import { Spinner } from '../ui/spinner';
import { toast } from 'sonner';
import { cartContext } from '@/providers/Cart-Provider';
import { redirect } from 'next/navigation';

export default function AddCartButton({ prodId }: { prodId: string }) {
    const [isLoading, setIsLoading] = useState(false)
    const { handleCart } = useContext(cartContext)

    async function addProductToCart(produtId: string) {

        try {
            setIsLoading(true)
            const response = await addToCart(produtId)
            console.log(response);
            if (response.status == "success") {
                toast.success(response.message)
            }
            handleCart()
        } catch (error: any) {
            console.log(error);
            toast.error(error.message)
            redirect("/login")

        } finally {
            setIsLoading(false)
        }
    }
    return (
        <>

            <Button disabled={isLoading} onClick={() => {
                addProductToCart(prodId)
            }} className=' grow cursor-pointer'>
                {isLoading ? <Spinner /> : <>
                    Add to cart
                    <ShoppingCart className='size-6' />
                </>}
            </Button>
        </>
    )

}
