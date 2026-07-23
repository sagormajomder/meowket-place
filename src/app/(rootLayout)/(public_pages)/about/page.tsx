import Container from '@/components/Container';
import SectionTitle from '@/components/SectionTitle';
import { Card, CardContent } from '@/components/ui/card';
import { GoGoal, GoPeople } from 'react-icons/go';
import { LuBox } from 'react-icons/lu';
import { MdOutlineStars } from 'react-icons/md';
import { RiUserStarLine } from 'react-icons/ri';

export default function AboutPage() {
  return (
    <section className='py-10 h-full'>
      <Container>
        <SectionTitle
          title='About Us'
          desc='MeowketPlace is a pet-focused marketplace designed to simplify shopping for pet essentials, offering a clean, playful, and trustworthy experience for owners and their beloved companions.'
        />

        {/* Mission and Vision */}
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 my-16 max-w-4xl mx-auto'>
          {/* Card 1 */}
          <Card className='border border-border shadow-sm rounded-xl overflow-hidden hover:shadow-md transition-shadow duration-200'>
            <CardContent className='py-8 px-6 space-y-3'>
              <GoGoal className='text-5xl text-primary-dark' />
              <div>
                <h3 className='heading-tertiary font-bold'>Our Mission</h3>
                <p className='text-sm text-muted-foreground leading-relaxed mt-1'>
                  Our mission is to make pet care accessible and enjoyable by
                  providing quality products, seamless navigation, and a
                  user-friendly platform tailored to every pet owner's needs.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Card 2 */}
          <Card className='border border-border shadow-sm rounded-xl overflow-hidden hover:shadow-md transition-shadow duration-200'>
            <CardContent className='py-8 px-6 space-y-3'>
              <MdOutlineStars className='text-5xl text-primary-dark' />
              <div>
                <h3 className='heading-tertiary font-bold'>Our Vision</h3>
                <p className='text-sm text-muted-foreground leading-relaxed mt-1'>
                  We envision a world where pet owners can confidently find
                  everything their pets need in one place, fostering healthier,
                  happier lives through convenience, trust, and innovation.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Why we started */}
        <div className='my-20 max-w-4xl mx-auto'>
          <SectionTitle
            title='Why We Started'
            desc='We started MeowketPlace to bridge the gap between pet owners and reliable products, creating a dedicated space that combines love for animals with modern e-commerce simplicity.'
          />
        </div>

        {/* Our team */}
        <div className='max-w-4xl mx-auto space-y-8'>
          <SectionTitle title='Our Team' />
          <div className='grid grid-cols-1 sm:grid-cols-3 gap-6'>
            {/* Box 1 */}
            <Card className='border border-border shadow-sm rounded-xl text-center hover:shadow-md transition-shadow duration-200'>
              <CardContent className='py-8 px-5 space-y-3 flex flex-col items-center justify-center'>
                <GoPeople className='text-5xl text-primary-dark mx-auto' />
                <div>
                  <h3 className='heading-tertiary font-bold'>Dedicated Members</h3>
                  <p className='text-xs text-muted-foreground mt-1'>We work together to bring you the best experience.</p>
                </div>
              </CardContent>
            </Card>
            
            {/* Box 2 */}
            <Card className='border border-border shadow-sm rounded-xl text-center hover:shadow-md transition-shadow duration-200'>
              <CardContent className='py-8 px-5 space-y-3 flex flex-col items-center justify-center'>
                <LuBox className='text-5xl text-primary-dark mx-auto' />
                <div>
                  <h3 className='heading-tertiary font-bold'>Quality Assurance</h3>
                  <p className='text-xs text-muted-foreground mt-1'>Every product is carefully checked before delivery.</p>
                </div>
              </CardContent>
            </Card>

            {/* Box 3 */}
            <Card className='border border-border shadow-sm rounded-xl text-center hover:shadow-md transition-shadow duration-200'>
              <CardContent className='py-8 px-5 space-y-3 flex flex-col items-center justify-center'>
                <RiUserStarLine className='text-5xl text-primary-dark mx-auto' />
                <div>
                  <h3 className='heading-tertiary font-bold'>Customer First</h3>
                  <p className='text-xs text-muted-foreground mt-1'>Your happiness is our top priority at all times.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
