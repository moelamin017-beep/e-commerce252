"use client"
import Link from 'next/link'
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,

} from "@/components/ui/navigation-menu"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


import { ShoppingCart, User } from 'lucide-react'
import { signOut, useSession } from 'next-auth/react'
import { Badge } from '../ui/badge'
import { useContext } from 'react'
import { cartContext } from '@/providers/Cart-Provider'
import { Spinner } from '../ui/spinner'

export default function Navbar() {

  const { numOfCartItem, isLoading } = useContext(cartContext)

  const { data: session, status } = useSession()
  console.log(status);
  function logOutUser() {
    signOut({ callbackUrl: "/login" })
  }

  return (
    <>
      <nav className='bg-[#F5F5F5E5] p-5 fixed w-full '>
        <div className="max-w-6xl mx-auto flex items-center justify-between ">

          <div className="nav-logo flex items-center gap-2">
            <Avatar className='rounded-lg'>
              <AvatarFallback className='bg-black text-white rounded-lg font-bold text-lg'>S</AvatarFallback>
            </Avatar>
            <Link className=' font-bold text-2xl ' href="/">ShopMarket</Link>
          </div>

          <div className="nav-links">
            <NavigationMenu className='gap-3'>
              <NavigationMenuItem>
                <NavigationMenuLink asChild >
                  <Link href="/products" className=' hover:bg-black hover:text-white'>Products</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild >
                  <Link href="/brands" className=' hover:bg-black hover:text-white'>Brands</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild >
                  <Link href="/categories" className=' hover:bg-black hover:text-white'>categorises</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenu>
          </div>

          <div className="nav-action flex gap-2 items-center">
            <p> {session?.user?.name}</p>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <User className='size-6' />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-32">
                <DropdownMenuGroup>
                  {session ? <>
                    <DropdownMenuItem asChild>
                      <Link href="/allorders"> Your Orders</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/resetpassword"> Reset Password</Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      <DropdownMenuItem onClick={logOutUser} variant="destructive">Log out</DropdownMenuItem>
                    </DropdownMenuGroup>
                  </> : <>
                    <DropdownMenuItem asChild>
                      <Link href="/login"> Login</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/register"> Register</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/forgetpassword"> Forget Password</Link>
                    </DropdownMenuItem>
                  </>}

                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            {session && <Link href="/cart" className=' relative'>
              <Badge className='h-6 min-w-6 absolute bottom-full start-full -translate-x-2 translate-y-2 bg-black rounded-full text-white font-bold'>
                {isLoading ? <Spinner /> : numOfCartItem}
              </Badge>

              <ShoppingCart className='size-6' />
            </Link>}
          </div>


        </div>

      </nav>

    </>
  )
}
