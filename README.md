# Supabase Test Site

A simple Next.js front-end application to test saving messages to a Supabase database.

## Setup

1. Ensure you have a Supabase database running locally or remotely.
2. Create a table called `messages` with a column `content` of type `text`.
3. Set the environment variables in `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Enter a message in the text area and click "Save to Database" to test the connection.

## Learn More

- [Supabase Documentation](https://supabase.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
