"use client"
import { useContext, useState } from 'react'
import { Button } from '../ui/button'
import { CartProductI } from '@/interface/cart'
import Image from 'next/image'
import { deleteCartProduct, updateCartProductCount } from '@/actions/cart.Actions'
import { toast } from 'sonner'
import { Spinner } from '../ui/spinner'
import { cartContext } from '@/providers/Cart-Provider'


export default function CartItem({ product, setProducts }: { product: CartProductI, setProducts: (products: CartProductI[]) => void }) {

    const { handleCart } = useContext(cartContext)


    const [isLoading, setIsLoading] = useState(false)

    async function deleteProduct(id: string) {
        try {
            setIsLoading(true)
            const data = await deleteCartProduct(id)
            console.log(data);
            if (data.status == "success") {
                toast.success("Product Removed Successflly")
            }
            setProducts(data.data.products)
            handleCart()
        } catch (error) {
            console.log(error);
            toast.error("Error Occured")

        } finally {
            setIsLoading(false)

        }

    }

    async function updateProductCount(id: string, newCount: number) {

        try {
            setIsLoading(true)
            const response = await updateCartProductCount(id, newCount)
            console.log(response);
            toast.success("Product Quantity Updated Successflly")
            setProducts(response.data.products)
            handleCart()
        } catch (error) {
            console.log(error);
            toast.error("Error Occured")
        } finally {
            setIsLoading(false)
        }


    }
    return (
        <>
            <div className='flex gap-4 rounded-xl border p-4 shadow-sm bg-card'>
                <Image width={100} height={100} src={product.product.imageCover} alt={product.product.title} className='w-24 h-24 rounded-lg object-cover md:w-20 md:h-20' />
                <div className='flex-1'>
                    <div className='flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3'>
                        <div>
                            <h3 className='font-semibold text-base md:text-lg line-clamp-2'>
                                {product.product.title}
                            </h3>
                            <p className=' text-sm text-muted-foreground mt-1'>
                                {product.product.brand.name}
                                {product.product.category.name}
                            </p>
                        </div>

                        <div className='text-right'>
                            <div className=' font-semibold flex flex-col'>
                                <span className='text-gray-700'>{product.count} x {product.price}</span>
                                {product.price * product.count} EGP
                            </div>
                        </div>
                    </div>

                    <div className='mt-3 flex items-center justify-center flex-col sm:flex-row sm:items-start sm:justify-between gap-3'>
                        <div className='flex items-center gap-2'>

                            <button disabled={isLoading} onClick={() => {
                                updateProductCount(product.product._id, product.count - 1)
                            }} className='size-8 rounded-lg border cursor-pointer hover:bg-accent disabled:bg-slate-400 disabled:cursor-not-allowed'>
                                {isLoading ? <Spinner /> : "-"}
                            </button>

                            <span className='w-6 text-center font-medium'>
                                {isLoading ? <Spinner /> : <>
                                    {product.count}
                                </>}
                            </span>

                            <button disabled={isLoading} onClick={() => {
                                updateProductCount(product.product._id, product.count + 1)
                            }} className='size-8 rounded-lg border hover:bg-accent cursor-pointer disabled:bg-slate-400 disabled:cursor-not-allowed'>
                                {isLoading ? <Spinner /> : "+"}
                            </button>

                        </div>

                        <Button onClick={() => { deleteProduct(product.product._id) }} variant={'outline'} className='mt-2 ms-auto text-destructive flex cursor-pointer'>
                            {isLoading ? <Spinner /> : " Remove"}
                        </Button>

                    </div>
                </div>
            </div>
        </>
    )
}
