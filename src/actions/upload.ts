'use server';

import { auth } from '@clerk/nextjs/server';

export async function uploadImageToImgBB(formData: FormData) {
  const { userId } = await auth();
  if (!userId) {
    return { success: false, error: 'Unauthorized' };
  }

  const image = formData.get('image');
  if (!image) {
    return { success: false, error: 'No image provided' };
  }

  const apiKey = process.env.IMGBB_API_KEY;
  if (!apiKey) {
    return { success: false, error: 'ImgBB API key is not configured' };
  }

  try {
    const uploadFormData = new FormData();
    uploadFormData.append('image', image);

    const res = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
      method: 'POST',
      body: uploadFormData,
    });

    if (!res.ok) {
      throw new Error('Failed to upload image to ImgBB');
    }

    const data = await res.json();
    return { success: true, url: data.data.url };
  } catch (error: any) {
    console.error('Image upload error:', error);
    return { success: false, error: error.message || 'Failed to upload image' };
  }
}
