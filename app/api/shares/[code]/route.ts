import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(
  request: Request,
  { params }: { params: { code: string } }
) {
  try {
    const { data: share, error: shareError } = await supabase
      .from('shares')
      .select('*')
      .eq('code', params.code.toUpperCase())
      .single();

    if (shareError || !share) {
      return NextResponse.json(
        { error: 'Share not found' },
        { status: 404 }
      );
    }

    const { data: files, error: filesError } = await supabase
      .from('files')
      .select('*')
      .eq('share_id', share.id);

    if (filesError) throw filesError;

    return NextResponse.json({ share, files });
  } catch (error) {
    console.error('Error fetching share:', error);
    return NextResponse.json(
      { error: 'Failed to fetch share' },
      { status: 500 }
    );
  }
}
