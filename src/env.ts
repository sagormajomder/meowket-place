import { z } from 'zod';

// ─── Server-side Schemas (Only validated on Server) ─────────────────────────────
const serverSchema = z.object({
  STRIPE_SECRET_KEY: z
    .string({ error: 'STRIPE_SECRET_KEY is required' })
    .trim()
    .min(1, { error: 'STRIPE_SECRET_KEY cannot be blank in .env' })
    .refine(val => val.startsWith('sk_live_') || val.startsWith('sk_test_'), {
      error: 'STRIPE_SECRET_KEY must start with sk_live_ or sk_test_',
    }),

  CLERK_SECRET_KEY: z
    .string({ error: 'CLERK_SECRET_KEY is required' })
    .trim()
    .min(1, { error: 'CLERK_SECRET_KEY cannot be blank in .env' })
    .refine(val => val.startsWith('sk_live_') || val.startsWith('sk_test_'), {
      error: 'CLERK_SECRET_KEY must start with sk_live_ or sk_test_',
    }),

  MONGODB_URI: z
    .string({ error: 'MONGODB_URI is required' })
    .trim()
    .min(1, { error: 'MONGODB_URI cannot be blank in .env' })
    .refine(
      val => val.startsWith('mongodb://') || val.startsWith('mongodb+srv://'),
      { error: 'MONGODB_URI must start with mongodb:// or mongodb+srv://' },
    ),

  IMGBB_API_KEY: z
    .string({ error: 'IMGBB_API_KEY is required' })
    .trim()
    .min(1, { error: 'IMGBB_API_KEY cannot be blank in .env' }),
});

// ─── Client-side Schemas (Validated on Server AND Client) ───────────────────────
const clientSchema = z.object({
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: z
    .string({ error: 'NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY is required' })
    .trim()
    .min(1, {
      error: 'NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY cannot be blank in .env',
    })
    .refine(val => val.startsWith('pk_live_') || val.startsWith('pk_test_'), {
      error:
        'NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY must start with pk_live_ or pk_test_',
    }),

  NEXT_PUBLIC_BASE_URL: z
    .string({ error: 'NEXT_PUBLIC_BASE_URL is required' })
    .trim()
    .min(1, { error: 'NEXT_PUBLIC_BASE_URL cannot be blank in .env' })
    .pipe(z.url({ error: 'NEXT_PUBLIC_BASE_URL must be a valid URL' })),

  NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: z
    .string({ error: 'NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY is required' })
    .trim()
    .min(1, {
      error: 'NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY cannot be blank in .env',
    })
    .refine(val => val.startsWith('pk_live_') || val.startsWith('pk_test_'), {
      error:
        'NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY must start with pk_live_ or pk_test_',
    }),

  NEXT_PUBLIC_CLERK_SIGN_IN_URL: z
    .string({ error: 'NEXT_PUBLIC_CLERK_SIGN_IN_URL is required' })
    .trim()
    .min(1, { error: 'NEXT_PUBLIC_CLERK_SIGN_IN_URL cannot be blank in .env' })
    .refine(val => val.startsWith('/'), {
      error:
        'NEXT_PUBLIC_CLERK_SIGN_IN_URL must be a relative path starting with /',
    }),

  NEXT_PUBLIC_CLERK_SIGN_UP_URL: z
    .string({ error: 'NEXT_PUBLIC_CLERK_SIGN_UP_URL is required' })
    .trim()
    .min(1, { error: 'NEXT_PUBLIC_CLERK_SIGN_UP_URL cannot be blank in .env' })
    .refine(val => val.startsWith('/'), {
      error:
        'NEXT_PUBLIC_CLERK_SIGN_UP_URL must be a relative path starting with /',
    }),
});

const isServer = typeof window === 'undefined';

// ─── Safe Parse Execution ──────────────────────────────────────────────────────
const parseEnv = () => {
  if (isServer) {
    // On the server: validate both server and client keys
    const combinedSchema = z.object({
      ...serverSchema.shape,
      ...clientSchema.shape,
    });

    const parsed = combinedSchema.safeParse(process.env);
    if (!parsed.success) {
      console.error('❌ Environment validation failed:');
      console.error(parsed.error.format());
      throw new Error('Invalid environment variables');
    }
    return parsed.data;
  } else {
    // On the client (browser): validate client-only keys
    const parsed = clientSchema.safeParse({
      NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY:
        process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
      NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL,
      NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY:
        process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
      NEXT_PUBLIC_CLERK_SIGN_IN_URL: process.env.NEXT_PUBLIC_CLERK_SIGN_IN_URL,
      NEXT_PUBLIC_CLERK_SIGN_UP_URL: process.env.NEXT_PUBLIC_CLERK_SIGN_UP_URL,
      IMGBB_API_KEY: process.env.IMGBB_API_KEY,
    });

    if (!parsed.success) {
      console.error('❌ Client environment validation failed:');
      console.error(parsed.error.format());
      throw new Error('Invalid client environment variables');
    }
    return parsed.data;
  }
};

// Safe variables lookup proxy to prevent server secrets leaking on client
export const env = new Proxy(parseEnv(), {
  get(target, prop: string) {
    if (!isServer && !prop.startsWith('NEXT_PUBLIC_')) {
      throw new Error(
        `❌ Access Denied: Attempted to access server-only environment variable "${prop}" on the client.`,
      );
    }
    return Reflect.get(target, prop);
  },
}) as z.infer<typeof serverSchema> & z.infer<typeof clientSchema>;
