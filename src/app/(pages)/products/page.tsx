import React from 'react';
import { ProductI } from '@/interface/product';
import { getAllProduct } from '@/services/products.services'
import {
  Card,

  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from 'next/image';
import { Heart, Star } from 'lucide-react';
import Link from 'next/link';
import AddCartButton from '@/components/products/addToCartBtn';

export default async function Products() {


  const { data } = await getAllProduct()
  const products: ProductI[] = data

 

  return (
    <>
      <main>
        <div className=" max-w-6xl mx-auto ">

          <div className="grid grid-cols-12 gap-5">

            {products.map((prod) =>
              <React.Fragment key={prod._id} >

                <div className=" col-span-3">


                  <Card className=' h-full'>
                    <Link href={`/products/${prod._id}`}>
                      <Image className=' object-fill' width={300} height={400} src={prod.imageCover} alt='productImg' />
                      <CardHeader>
                        <CardDescription>{prod.brand.name}</CardDescription>
                        <CardTitle>{prod.title}</CardTitle>
                        <CardDescription>{prod.category.name}</CardDescription>
                      </CardHeader>
                      <CardContent className='flex'>
                        {[0, 1, 2, 3, 4].map((star, index) => {
                          const filledStar = star < Math.round(prod.ratingsAverage)
                          return <React.Fragment key={index}>
                            <Star className={`size-6 ${filledStar ? "text-yellow-500 fill-yellow-500" : "text-gray-500 fill-gray-500"} `} />
                          </React.Fragment>
                        })}

                      </CardContent>
                      <CardContent>
                        Price: <strong>{prod.price}</strong> EGP
                      </CardContent>
                    </Link>
                    <CardFooter className=' flex items-center gap-3'>

                      <AddCartButton prodId={prod._id} />
                      
                      <Heart className='size-6' />
                    </CardFooter>
                  </Card>


                </div>

              </React.Fragment>
            )}

          </div>

        </div>
      </main>
    </>
  )
}
