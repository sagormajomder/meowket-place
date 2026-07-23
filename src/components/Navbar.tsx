import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Show } from '@clerk/nextjs';
import { Menu } from 'lucide-react';
import Link from 'next/link';
import MenuLinks from './MenuLinks';
import UserSignIn from './UserSignIn';

export default async function Navbar() {
  return (
    <div className='flex items-center justify-between h-16 w-full'>
      {/* Brand logo */}
      <div className='flex items-center gap-2'>
        {/* Mobile menu trigger */}
        <div className='lg:hidden'>
          <Sheet>
            <SheetTrigger
              render={
                <Button variant='ghost' size='icon' className='mr-2'>
                  <Menu className='h-5 w-5' />
                  <span className='sr-only'>Toggle menu</span>
                </Button>
              }
            />

            <SheetContent side='left' className='w-60 pt-12'>
              <SheetTitle className='text-center mb-6 font-bold text-xl'>
                Meowket<span className='text-primary-dark'>Place</span>
              </SheetTitle>
              <nav className='flex flex-col gap-4 mt-4 ml-6'>
                <MenuLinks isMobile />
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        <Link href='/' className='text-xl font-bold flex tracking-tight'>
          Meowket
          <span className='text-primary-dark'>Place</span>
        </Link>
      </div>

      {/* Nav Links (Desktop) */}
      <div className='hidden lg:flex items-center gap-6'>
        <nav className='flex items-center gap-6'>
          <MenuLinks />
        </nav>
      </div>

      {/* Auth End */}
      <div className='flex items-center gap-4'>
        <Show when='signed-out'>
          <Link href='/login'>
            <Button className='rounded-full px-5 bg-gradient-to-r from-grad-1 to-grad-2 text-white font-medium hover:opacity-90 transition-opacity'>
              Login
            </Button>
          </Link>
        </Show>
        <Show when='signed-in'>
          <UserSignIn />
        </Show>
      </div>
    </div>
  );
}
