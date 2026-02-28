import React from 'react';
import { BrandI } from '@/interface/brands';
import { getAllBrands } from '@/services/brands.services';
import {Card} from "@/components/ui/card"
import Image from 'next/image';
import Link from 'next/link';


export default async function Brands() {


  const { data } = await getAllBrands()
  const Brands: BrandI[] = data

  return (
    <>
      <main>
        <div className=" max-w-6xl mx-auto ">
          <p className='text-3xl font-bold tracking-tight '>Brands</p>
          <div className="grid grid-cols-12 gap-5">

            {Brands.map((Brand) =>
              <React.Fragment key={Brand._id} >


                <div className=" col-span-3">
                  <Link href={`/brands/${Brand._id}`}>
                    <Card className=' h-full rounded-none'>
                      <Image className=' object-fill' width={300} height={400} src={Brand.image} alt='brandImg' />

                      <p className='text-center font-medium'>
                        {Brand.name}
                      </p>
                    </Card>
                  </Link>

                </div>

              </React.Fragment>
            )}

          </div>

        </div>
      </main>
    </>
  )
}
