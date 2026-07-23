'use server';

import { getDb } from '@/lib/db';
import { contactSchema, ContactInput } from '@/lib/validations/contact';

export async function submitContactForm(data: ContactInput) {
  // Validate data on the server
  const validationResult = contactSchema.safeParse(data);
  if (!validationResult.success) {
    return {
      success: false,
      error: validationResult.error.issues.map(i => i.message).join(', '),
    };
  }

  try {
    const db = await getDb();
    const contactsCollection = db.collection('contacts');
    
    await contactsCollection.insertOne({
      ...data,
      createdAt: new Date(),
    });

    return { success: true };
  } catch (error) {
    console.error('Error submitting contact form:', error);
    return { success: false, error: 'Something went wrong, please try again.' };
  }
}
