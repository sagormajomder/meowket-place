import Container from '@/components/Container';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import './../../globals.css';

export const metadata = {
  title: 'MeowketPlace',
  description: 'Your one‑stop shop for happy pets',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className='grid grid-rows-[auto_1fr_auto] min-h-screen bg-background'>
      <header className='sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60'>
        <Container>
          <Navbar />
        </Container>
      </header>
      <main className='min-w-0 py-10'>{children}</main>
      <Footer />
    </div>
  );
}
