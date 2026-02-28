import { Mail, MapPin, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <>
      <footer className=' bg-white border-t py-12 mt-10'>
        <div className='max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-5 gap-10'>

          <div className=' space-y-4'>
            <div className=" flex items-center gap-3">
              <div className='bg-black text-white w-10 h-10 flex justify-center items-center rounded-lg font-bold'>
                S
              </div>
              <span className=' font-bold text-2xl '>ShopMarket</span>
            </div>

            <p className=' text-gray-600 leading-6'>
              Your one-stop destination for the
              latest technology, fashion, and
              lifestyle products. Quality
              guaranteed with fast shipping and
              excellent customer service.
            </p>

            <div className='space-y-3 text-gray-600'>
              <div className='flex items-center gap-2'>
                <MapPin size={18} />
                <span>123 Shop Street, Octoper City, DC 12345</span>
              </div>

              <div className='flex items-center gap-2'>
                <Phone size={18} />
                <span>(+20) 01093333333</span>
              </div>

              <div className='flex items-center gap-2'>
                <Mail size={18} />
                <span>support@shopmart.com</span>
              </div>
            </div>
          </div>

          <div className='flex flex-col  space-y-4'>
            
              <span className=' font-bold text-xl '>SHOP</span>
            

            <div className='space-y-5 flex flex-col text-gray-600'>
              
                <span>Electronics</span>

                <span>Fashion</span>

                <span>Home & Garden</span>

                <span>Sports</span>

                <span>Deals</span>
              

            
            </div>
          </div>

          <div className='flex flex-col space-y-4'>
            
              <span className=' font-bold text-xl '>CUSTOMER SERVICE</span>
            

            <div className='space-y-5 flex flex-col text-gray-600'>
              
                <span>Contact Us</span>

                <span>Help Center</span>

                <span>Track Your Order</span>

                <span>Returns & Exchanges</span>

                <span>Size Guide</span>
      
            </div>
          </div>

          <div className='flex flex-col space-y-4'>
            
              <span className=' font-bold text-xl '>ABOUT</span>
            

            <div className='space-y-5 flex flex-col text-gray-600'>
              
                <span>About shopmart</span>

                <span>Careers</span>

                <span>Press</span>

                <span>Investor Relations</span>

                <span>Sustainability</span>
      
            </div>
          </div>

          <div className='flex flex-col space-y-4'>
            
              <span className=' font-bold text-xl '>POLICIES</span>
            

            <div className='space-y-5 flex flex-col text-gray-600'>
              
                <span>Privacy Policy</span>

                <span>Terms of Service</span>

                <span>Cookie Policy</span>

                <span>Shipping Policy</span>

                <span>Refund Policy</span>
      
            </div>
          </div>


        </div>
      </footer>
    </>
  )
}



