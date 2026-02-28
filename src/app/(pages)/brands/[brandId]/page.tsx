import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import { getSpecificBrand } from '@/services/brands.services'
import { BrandI } from '@/interface/brands'


interface BrandIdType {
  brandId: string
}
export default async function BrandDetalis({ params }: { params: Promise<BrandIdType> }) {

  const { brandId } = await params
  const { data } = await getSpecificBrand(brandId)
  const brand: BrandI = data
  return (
    <>
      <main>
        <div className="max-w-6xl mx-auto ">

          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink className='text-lg' href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink className='text-lg' href="/brands">Brands</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className='text-lg font-bold'>Brand Detalis</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>



        </div>
      </main>

    </>




  )
}
