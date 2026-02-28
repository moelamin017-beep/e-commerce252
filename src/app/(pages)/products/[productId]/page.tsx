import { ProductI } from '@/interface/product';
import { getSpecificProduct } from '@/services/products.services';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from 'next/image';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,

} from "@/components/ui/carousel"

interface ProductIdType {
  productId: string
}

export default async function ProductDetalis({ params }: { params: Promise<ProductIdType> }) {

  const { productId } = await params
  const { data } = await getSpecificProduct(productId)
  const product: ProductI = data

  return (
    <>
      <main>

        <div className="max-w-6xl mx-auto ">

          <Breadcrumb >
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink className='text-lg' href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink className='text-lg' href="/products">products</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className='text-lg font-bold'>Product Detalis</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <Card className='grid grid-cols-3 mt-6'>

            <div className="  col-span-1">

              <Carousel opts={{
                align: "start",
                loop: true,
              }}>

                <CarouselContent>
                  {product.images.map((img) =>
                    <CarouselItem key={img}>
                      <div className='w-full h-100 relative'>
                        <Image fill src={img} alt='productImg' className=' object-contain' />
                      </div>
                    </CarouselItem>)}
                </CarouselContent>
              </Carousel>
            </div>

            
            <div className="col-span-2 flex justify-center items-center">
              <div className='w-full space-y-8'>
                <CardHeader>
                  <CardDescription>{product.brand.name}</CardDescription>
                  <CardTitle>{product.title}</CardTitle>
                  <CardDescription>{product.category.name}</CardDescription>
                  <CardDescription>{product.description}</CardDescription>
                </CardHeader>

                <CardContent className='flex'>
                  {[0, 1, 2, 3, 4].map((star, index) => {
                    const filledStar = star < Math.round(product.ratingsAverage)
                    return <React.Fragment key={index}>
                      <Star className={`size-6 ${filledStar ? "text-yellow-500 fill-yellow-500" : "text-gray-500 fill-gray-500"} `} />
                    </React.Fragment>
                  })}

                </CardContent>

                <CardContent>
                  Price: <strong>{product.price}</strong> EGP
                </CardContent>

                <CardFooter className=' flex items-center gap-3'>
                  <Button className=' grow'>
                    Add to cart
                    <ShoppingCart className='size-6' />
                  </Button>
                  <Heart className='size-6' />
                </CardFooter>
              </div>
            </div>




          </Card>

        </div>





      </main>

    </>
  )
}
