'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

interface MenuLinksProps {
  isMobile?: boolean;
}

export default function MenuLinks({ isMobile = false }: MenuLinksProps) {
  const pathname = usePathname();

  const links = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact Us', href: '/contact' },
  ];

  return (
    <>
      {links.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              'text-sm font-medium transition-colors hover:text-primary-dark',
              isActive
                ? 'text-primary-dark font-semibold'
                : 'text-muted-foreground',
              isMobile ? 'text-base py-2 border-b border-border/40' : ''
            )}
          >
            {link.name}
          </Link>
        );
      })}
    </>
  );
}
