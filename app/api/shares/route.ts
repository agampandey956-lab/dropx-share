import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { generateCode } from '@/lib/utils';

export async function POST(request: Request) {
  try {
    const { files } = await request.json();

    let code = generateCode();
    let codeExists = true;
    
    while (codeExists) {
      const { data: existingShare } = await supabase
        .from('shares')
        .select('id')
        .eq('code', code)
        .single();
      
      if (existingShare) {
        code = generateCode();
      } else {
        codeExists = false;
      }
    }

    const { data: share, error: shareError } = await supabase
      .from('shares')
      .insert({ code })
      .select('*')
      .single();

    if (shareError) throw shareError;

    const fileRecords = files.map((file: any) => ({
      share_id: share.id,
      filename: file.filename,
      file_size: file.file_size,
      storage_path: file.storage_path,
    }));

    const { error: filesError } = await supabase
      .from('files')
      .insert(fileRecords);

    if (filesError) throw filesError;

    return NextResponse.json({ code: share.code });
  } catch (error) {
    console.error('Error creating share:', error);
    return NextResponse.json(
      { error: 'Failed to create share' },
      { status: 500 }
    );
  }
}
