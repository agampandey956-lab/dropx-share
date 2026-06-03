# DropX - Simple File Sharing

A modern, minimal file sharing application built with Next.js 14, Supabase, and Tailwind CSS.

## Features

- 📁 Drag & drop file uploads
- 🔒 No account or login required
- 🔗 Random 4-character share codes
- 📱 Fully responsive design
- 📦 Download single files or all as ZIP
- ⚡ Real-time upload progress
- 📏 File size limits (100MB per file, 1GB total)

## Tech Stack

- **Next.js 14** - React framework with App Router
- **Supabase** - Database and Storage
- **Tailwind CSS** - Utility-first CSS framework
- **TypeScript** - Type-safe development
- **JSZip** - Zip file generation

## Getting Started

### 1. Prerequisites

- Node.js 18+
- npm, yarn, or pnpm
- Supabase account (free tier works great!)

### 2. Set up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Create the database tables:

```sql
-- Create shares table
CREATE TABLE shares (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT now(),
  expires_at TIMESTAMP
);

-- Create files table
CREATE TABLE files (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  share_id UUID REFERENCES shares(id) ON DELETE CASCADE,
  filename TEXT NOT NULL,
  file_size BIGINT,
  storage_path TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);
```

3. Create a storage bucket named `dropx-files` and make it public
4. Add these storage policies:

```sql
-- Allow public downloads
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING ( bucket_id = 'dropx-files' );

-- Allow uploads
CREATE POLICY "Allow uploads"
ON storage.objects FOR INSERT
WITH CHECK ( bucket_id = 'dropx-files' );
```

5. Get your project URL and anon key from Project Settings → API

### 3. Configure Environment

Create a `.env.local` file in the root:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Install Dependencies & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser!

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your project in Vercel
3. Add your environment variables in Vercel project settings
4. Deploy! 🚀

### Other Platforms

- **Netlify**: Connect to your Git repo and set environment variables
- **Self-hosted**: Build with `npm run build` and run `npm start`

## Project Structure

```
boom/
├── app/                  # Next.js App Router
│   ├── about/           # About page
│   ├── download/        # Download page
│   ├── faqs/            # FAQ page
│   ├── terms/           # Terms & Conditions page
│   ├── [code]/          # Dynamic share code page
│   ├── api/             # API routes
│   │   └── shares/      # Share API
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── lib/
│   ├── supabase.ts      # Supabase client
│   └── utils.ts         # Utility functions
├── package.json
└── README.md
```

## Customization

- **File Limits**: Modify `MAX_FILE_SIZE` and `MAX_TOTAL_SIZE` in `app/page.tsx`
- **Colors**: Edit Tailwind colors in `app/globals.css`
- **Code Length**: Change the code generation in `lib/utils.ts`

## License

MIT
