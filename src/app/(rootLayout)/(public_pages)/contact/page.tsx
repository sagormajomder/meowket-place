'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Mail, Phone, MapPin, Loader2, Send } from 'lucide-react';
import Container from '@/components/Container';
import SectionTitle from '@/components/SectionTitle';
import { contactSchema, ContactInput } from '@/lib/validations/contact';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

import { submitContactForm } from '@/actions/contact';

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
  });

  const [isSubmit, setIsSubmit] = useState(false);

  async function handleContact(data: ContactInput) {
    setIsSubmit(true);
    try {
      const result = await submitContactForm(data);
      if (result.success) {
        toast.success('Successfully sent your message!');
        reset();
      } else {
        toast.error(result.error || 'Failed to send message.');
      }
    } catch (error) {
      toast.error('Something went wrong.');
    } finally {
      setIsSubmit(false);
    }
  }

  return (
    <section className='py-10 h-full'>
      <Container>
        <SectionTitle
          title='Contact Us'
          desc="Have any questions or need help? We're always here for you. Reach out anytime!"
        />
        
        {/* Info Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-6 my-16'>
          {/* Card 1 */}
          <div className='flex flex-col items-center bg-card text-card-foreground border border-border shadow-sm rounded-xl py-8 px-5 text-center hover:shadow-md transition-shadow duration-200'>
            <div className='p-3 bg-primary/10 rounded-full text-primary-dark mb-3'>
              <Mail className='h-6 w-6' />
            </div>
            <h3 className='heading-tertiary font-bold mb-1'>Email Us</h3>
            <p className='text-muted-foreground text-sm'>meowket-place@gmail.com</p>
          </div>
          
          {/* Card 2 */}
          <div className='flex flex-col items-center bg-card text-card-foreground border border-border shadow-sm rounded-xl py-8 px-5 text-center hover:shadow-md transition-shadow duration-200'>
            <div className='p-3 bg-primary/10 rounded-full text-primary-dark mb-3'>
              <Phone className='h-6 w-6' />
            </div>
            <h3 className='heading-tertiary font-bold mb-1'>Call Us</h3>
            <p className='text-muted-foreground text-sm'>+880 1234 567 890</p>
          </div>
          
          {/* Card 3 */}
          <div className='flex flex-col items-center bg-card text-card-foreground border border-border shadow-sm rounded-xl py-8 px-5 text-center hover:shadow-md transition-shadow duration-200'>
            <div className='p-3 bg-primary/10 rounded-full text-primary-dark mb-3'>
              <MapPin className='h-6 w-6' />
            </div>
            <h3 className='heading-tertiary font-bold mb-1'>Visit Us</h3>
            <p className='text-muted-foreground text-sm'>Dhaka, Bangladesh</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className='max-w-2xl mx-auto bg-card border border-border shadow-sm rounded-xl p-6 md:p-8 mt-12'>
          <SectionTitle title='Send Us a Message' />
          
          <form onSubmit={handleSubmit(handleContact)} className='space-y-5 mt-6'>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              <div className='space-y-1.5'>
                <Label htmlFor='name'>Name</Label>
                <Input
                  id='name'
                  type='text'
                  placeholder='John Doe'
                  disabled={isSubmit}
                  {...register('name')}
                />
                {errors.name && (
                  <p className='text-destructive text-xs'>{errors.name.message}</p>
                )}
              </div>

              <div className='space-y-1.5'>
                <Label htmlFor='email'>Email Address</Label>
                <Input
                  id='email'
                  type='email'
                  placeholder='example@gmail.com'
                  disabled={isSubmit}
                  {...register('email')}
                />
                {errors.email && (
                  <p className='text-destructive text-xs'>{errors.email.message}</p>
                )}
              </div>
            </div>

            <div className='space-y-1.5'>
              <Label htmlFor='subject'>Message Subject</Label>
              <Input
                id='subject'
                type='text'
                placeholder='How can we help you?'
                disabled={isSubmit}
                {...register('subject')}
              />
              {errors.subject && (
                <p className='text-destructive text-xs'>{errors.subject.message}</p>
              )}
            </div>

            <div className='space-y-1.5'>
              <Label htmlFor='message'>Message</Label>
              <Textarea
                id='message'
                placeholder='Type your message here...'
                rows={5}
                disabled={isSubmit}
                {...register('message')}
              />
              {errors.message && (
                <p className='text-destructive text-xs'>{errors.message.message}</p>
              )}
            </div>

            <Button
              type='submit'
              disabled={isSubmit}
              className='w-full py-6 font-semibold bg-gradient-to-r from-grad-1 to-grad-2 text-white border-none shadow-none hover:opacity-90 transition-opacity'
            >
              {isSubmit ? (
                <>
                  <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                  Sending...
                </>
              ) : (
                <>
                  <Send className='mr-2 h-4 w-4' />
                  Send Message
                </>
              )}
            </Button>
          </form>
        </div>
      </Container>
    </section>
  );
}
