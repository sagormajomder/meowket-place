import { Loader2 } from 'lucide-react';

export default function Loader() {
  return (
    <div className='w-full flex items-center justify-center min-h-screen bg-background'>
      <div className='flex flex-col items-center gap-2'>
        <Loader2 className='h-12 w-12 animate-spin text-primary' />
        <p className='text-sm text-muted-foreground animate-pulse font-medium'>
          Loading MeowketPlace...
        </p>
      </div>
    </div>
  );
}
