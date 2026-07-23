'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect, useTransition } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function ProductFilterBar({ currentQ, currentSort }: { currentQ: string, currentSort: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const [query, setQuery] = useState(currentQ);

  useEffect(() => {
    const handler = setTimeout(() => {
      const currentParamQ = searchParams.get('q') || '';
      if (query !== currentParamQ) {
        updateUrl(query, currentSort);
      }
    }, 500);
    return () => clearTimeout(handler);
  }, [query, currentSort, searchParams]);

  const updateUrl = (q: string, sort: string) => {
    const params = new URLSearchParams(searchParams);
    if (q) {
      params.set('q', q);
    } else {
      params.delete('q');
    }
    if (sort && sort !== 'default') {
      params.set('sort', sort);
    } else {
      params.delete('sort');
    }
    startTransition(() => {
      router.push(`?${params.toString()}`);
    });
  };

  const handleSortChange = (value: string | null) => {
    updateUrl(query, value || 'default');
  };

  return (
    <div className='flex flex-col sm:flex-row sm:justify-between items-stretch sm:items-center gap-4 mb-8 max-w-4xl mx-auto'>
      <div className='w-full sm:w-[200px]'>
        <Select value={currentSort} onValueChange={handleSortChange}>
          <SelectTrigger className='w-full cursor-pointer bg-card'>
            <SelectValue placeholder="Sort products" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='default' className='cursor-pointer'>Default Sorting</SelectItem>
            <SelectItem value='high' className='cursor-pointer'>Sort by High Price</SelectItem>
            <SelectItem value='low' className='cursor-pointer'>Sort by Low Price</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className='relative flex-1 max-w-md w-full'>
        <Search className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground' />
        <Input
          type='search'
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder='Search products...'
          className='pl-10 w-full bg-card'
        />
        {isPending && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground animate-pulse">Loading...</span>}
      </div>
    </div>
  );
}
