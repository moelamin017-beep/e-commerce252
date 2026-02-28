import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import { CategoryI } from '@/interface/categories'
import { getSpecificCategories } from '@/services/categories.services'


interface CategorieIdType {
  categorieId: string
}
export default async function CategoriesDetalis({ params }: { params: Promise<CategorieIdType> }) {

  const { categorieId } = await params
  const { data } = await getSpecificCategories(categorieId)
  const categorie: CategoryI = data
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
                <BreadcrumbLink className='text-lg' href="/categories">Categories</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className='text-lg font-bold'>Categorie Detalis</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

     

        </div>
      </main>

    </>




  )
}
