'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { SignOutButton, useUser } from '@clerk/nextjs';
import { LayoutDashboard, LogOut } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function UserSignIn() {
  const { user, isLoaded } = useUser();
  const pathname = usePathname();

  if (!isLoaded || !user) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className='focus:outline-none cursor-pointer'>
        <Avatar className='h-9 w-9 border border-border/80 hover:opacity-90 transition-opacity'>
          <AvatarImage
            src={user.imageUrl}
            alt={user.fullName || 'User avatar'}
          />
          <AvatarFallback>{user.firstName?.charAt(0) || 'U'}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent align='end' className='w-56 mt-1 p-1'>
        <DropdownMenuGroup>
          <DropdownMenuLabel className='font-normal p-2'>
            <div className='flex flex-col space-y-1'>
              <p className='text-sm font-semibold leading-none text-foreground'>
                {user.fullName}
              </p>
              <p className='text-xs leading-none text-muted-foreground truncate'>
                {user.primaryEmailAddress?.emailAddress}
              </p>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          render={
            <Link
              href='/dashboard/my-orders'
              className={`flex items-center gap-2 w-full ${
                pathname.startsWith('/dashboard')
                  ? 'text-primary-dark font-medium'
                  : ''
              }`}
            />
          }
          className='cursor-pointer p-2'>
          <LayoutDashboard className='h-4 w-4' />
          <span>Dashboard</span>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <SignOutButton>
          <DropdownMenuItem className='text-destructive focus:bg-destructive/10 focus:text-destructive cursor-pointer p-2 gap-2'>
            <LogOut className='h-4 w-4' />
            <span>Logout</span>
          </DropdownMenuItem>
        </SignOutButton>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
