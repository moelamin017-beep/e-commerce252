import React from 'react';
import {Card} from "@/components/ui/card"
import Image from 'next/image';
import Link from 'next/link';
import { getAllCategories } from '@/services/categories.services';
import { CategoryI } from '@/interface/categories';


export default async function Categories() {


  const { data } = await getAllCategories()
  const Categories: CategoryI[] = data
  console.log(data);

  return (
    <>
      <main>
        <div className=" max-w-7xl mx-auto ">
          <p className='py-5 text-2xl font-bold'>Categories</p>
          <div className="grid grid-cols-12 gap-5">

            {Categories.map((Categorie) =>
              <React.Fragment key={Categorie._id} >


                <div className=" col-span-3">
                  <Link href={`/categories/${Categorie._id}`}>
                    <Card className=' h-full rounded-none'>
                      <Image className=' object-fill' width={300} height={400} src={Categorie.image} alt='brandImg' />

                      <p className='text-center font-medium'>
                        {Categorie.name}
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
