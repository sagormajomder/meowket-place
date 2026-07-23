import Link from 'next/link';
import { FaFacebook, FaTwitter, FaYoutube } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className='bg-muted/50 border-t border-border py-12 px-4 text-center mt-12'>
      <div className='max-w-7xl mx-auto flex flex-col items-center gap-6'>
        {/* Navigation */}
        <nav className='flex flex-wrap justify-center gap-6 text-sm font-medium text-muted-foreground'>
          <Link href='/about' className='hover:text-primary-dark hover:underline underline-offset-4 transition-colors'>
            About Us
          </Link>
          <Link href='/contact' className='hover:text-primary-dark hover:underline underline-offset-4 transition-colors'>
            Contact Us
          </Link>
          <a className='hover:text-primary-dark hover:underline underline-offset-4 transition-colors cursor-pointer'>Jobs</a>
          <a className='hover:text-primary-dark hover:underline underline-offset-4 transition-colors cursor-pointer'>Press kit</a>
        </nav>

        {/* Social Icons */}
        <div className='flex gap-4 text-muted-foreground'>
          <a href='#' aria-label='Facebook' className='hover:text-primary-dark transition-colors'>
            <FaFacebook className='h-5 w-5' />
          </a>
          <a href='#' aria-label='Twitter' className='hover:text-primary-dark transition-colors'>
            <FaTwitter className='h-5 w-5' />
          </a>
          <a href='#' aria-label='YouTube' className='hover:text-primary-dark transition-colors'>
            <FaYoutube className='h-5 w-5' />
          </a>
        </div>

        {/* Copyright */}
        <aside className='text-xs text-muted-foreground/80 mt-2'>
          <p>
            Copyright © {new Date().getFullYear()} - All rights reserved by{' '}
            <span className='font-semibold text-foreground'>MeowketPlace</span>
          </p>
        </aside>
      </div>
    </footer>
  );
}
