# DropX Setup Guide

## 1. Create Supabase Project

1. Go to https://supabase.com
2. Create a new project

## 2. Create Database Tables

Go to SQL Editor in Supabase and run these two queries:

### Create shares table:
```sql
CREATE TABLE shares (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    code TEXT UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT now(),
    expires_at TIMESTAMP
);
```

### Create files table:
```sql
CREATE TABLE files (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    share_id UUID REFERENCES shares(id) ON DELETE CASCADE,
    filename TEXT NOT NULL,
    file_size BIGINT,
    storage_path TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT now()
);
```

## 3. Create Storage Bucket

1. Go to Storage in Supabase
2. Create a new bucket called `dropx-files`
3. Make it **public** (important for file access)
4. Set up policies to allow uploads and downloads:

### Storage Policies:
```sql
-- Allow public downloads
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING ( bucket_id = 'dropx-files' );

-- Allow uploads (for demo purposes)
CREATE POLICY "Allow uploads"
ON storage.objects FOR INSERT
WITH CHECK ( bucket_id = 'dropx-files' );
```

## 4. Update Environment Variables

Open `.env.local` and replace with your Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=your-project-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

You can find these in your Supabase project settings under API.

## 5. Run the App

```bash
npm run dev
```

The app will be available at http://localhost:3000
