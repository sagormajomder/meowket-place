'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IoMdAddCircleOutline } from 'react-icons/io';
import { IoListCircleOutline } from 'react-icons/io5';
import { LuClipboardList, LuHistory } from 'react-icons/lu';
import { Home, Menu, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuLinks = [
    {
      name: 'Homepage',
      href: '/',
      icon: <Home className='h-5 w-5' />,
    },
    {
      name: 'My Orders',
      href: '/dashboard/my-orders',
      icon: <LuHistory className='h-5 w-5' />,
    },
    {
      name: 'Add Product',
      href: '/dashboard/add-product',
      icon: <IoMdAddCircleOutline className='h-5.5 w-5.5' />,
    },
    {
      name: 'Added Products',
      href: '/dashboard/my-product',
      icon: <IoListCircleOutline className='h-5.5 w-5.5' />,
    },
    {
      name: 'Wishlist',
      href: '/dashboard/wishlist',
      icon: <LuClipboardList className='h-5 w-5' />,
    },
  ];

  const SidebarContent = () => (
    <div className='flex flex-col h-full bg-muted/30 border-r border-border'>
      {/* Brand area */}
      <div className='p-6 border-b border-border/60 flex items-center gap-2'>
        <ShoppingBag className='h-6 w-6 text-primary-dark' />
        <span className='font-bold text-lg text-foreground tracking-tight'>
          Meowket<span className='text-primary-dark'>Place</span>
        </span>
      </div>

      {/* Nav list */}
      <nav className='flex-1 p-4 space-y-1.5 overflow-y-auto'>
        {menuLinks.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200',
                isActive
                  ? 'bg-primary text-primary-foreground shadow-sm font-semibold'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              {item.icon}
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );

  return (
    <div className='min-h-screen flex flex-col lg:flex-row bg-background'>
      {/* Desktop Sidebar (Fixed) */}
      <aside className='hidden lg:block lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen'>
        <SidebarContent />
      </aside>

      {/* Main Area */}
      <div className='flex-1 flex flex-col min-w-0'>
        {/* Mobile Header */}
        <header className='lg:hidden sticky top-0 z-40 flex items-center justify-between h-16 px-4 bg-background border-b border-border'>
          <div className='flex items-center gap-2'>
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger render={
                <Button variant='ghost' size='icon' className='mr-2'>
                  <Menu className='h-5 w-5' />
                  <span className='sr-only'>Open sidebar</span>
                </Button>
              } />

              <SheetContent side='left' className='p-0 w-64'>
                <SheetTitle className='sr-only'>Navigation menu</SheetTitle>
                <SidebarContent />
              </SheetContent>
            </Sheet>

            <Link href='/' className='text-xl font-bold tracking-tight'>
              Meowket
              <span className='text-primary-dark'>Place</span>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className='flex-1 p-6 lg:p-10 max-w-7xl w-full mx-auto'>
          {children}
        </main>
      </div>
    </div>
  );
}
