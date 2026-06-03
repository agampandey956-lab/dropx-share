'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { formatBytes } from '@/lib/utils';
import { useParams, useRouter } from 'next/navigation';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

interface FileType {
  id: string;
  filename: string;
  file_size: number;
  storage_path: string;
}

export default function DownloadPage() {
  const params = useParams();
  const router = useRouter();
  const [code, setCode] = useState(params.code as string || '');
  const [files, setFiles] = useState<FileType[]>([]);
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (params.code) {
      fetchShare(params.code as string);
    }
  }, [params.code]);

  const fetchShare = async (shareCode: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`/api/shares/${shareCode}`);
      const data = await response.json();
      
      if (response.ok) {
        setFiles(data.files);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Failed to fetch share');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code) {
      router.push(`/${code.toUpperCase()}`);
    }
  };

  const downloadFile = async (file: FileType) => {
    try {
      const { data } = await supabase.storage
        .from('dropx-files')
        .createSignedUrl(file.storage_path, 60);

      if (data?.signedUrl) {
        window.open(data.signedUrl, '_blank');
      }
    } catch (err) {
      console.error('Error downloading file:', err);
    }
  };

  const downloadAllAsZip = async () => {
    setDownloading(true);
    try {
      const zip = new JSZip();
      
      for (const file of files) {
        const { data } = await supabase.storage
          .from('dropx-files')
          .download(file.storage_path);
        
        if (data) {
          zip.file(file.filename, data);
        }
      }
      
      const content = await zip.generateAsync({ type: 'blob' });
      saveAs(content, 'dropx-files.zip');
    } catch (err) {
      console.error('Error creating zip:', err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] flex flex-col items-center justify-center p-4 md:p-6">
      <div className="w-full max-w-md">
        <h1 className="text-3xl md:text-4xl font-bold text-white text-center mb-8 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">DropX</h1>
        
        {files.length === 0 && !loading && !error && (
          <form onSubmit={handleSubmit} className="space-y-5 bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8 shadow-2xl">
            <div className="text-center mb-2">
              <p className="text-gray-300 text-lg">Enter your share code</p>
            </div>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="ABCD"
              maxLength={4}
              autoComplete="off"
              className="w-full px-5 py-5 bg-gray-800 border-2 border-gray-600 rounded-2xl text-white text-center text-3xl font-black tracking-[0.5em] focus:outline-none focus:border-blue-500 transition-all duration-300"
            />
            <button
              type="submit"
              disabled={code.length !== 4}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-5 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none active:scale-98"
            >
              Get Files
            </button>
          </form>
        )}

        {loading && (
          <div className="text-center text-gray-400 text-lg bg-gray-900/50 backdrop-blur border border-gray-700/50 rounded-3xl p-12">
            <div className="animate-spin text-4xl mb-4">⏳</div>
            Loading files...
          </div>
        )}

        {error && (
          <div className="text-center bg-gray-900/50 backdrop-blur border border-red-500/30 rounded-3xl p-8">
            <p className="text-red-400 text-lg mb-6">❌ {error}</p>
            <button
              onClick={() => {
                setError(null);
                setCode('');
                setFiles([]);
              }}
              className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300"
            >
              Try again
            </button>
          </div>
        )}

        {files.length > 0 && (
          <div className="space-y-5">
            <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-6 md:p-7 shadow-2xl">
              <h2 className="text-white text-xl font-semibold mb-6 flex items-center gap-2">
                <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm font-medium">{files.length}</span>
                file{files.length > 1 ? 's' : ''} ready to download
              </h2>
              <div className="space-y-3">
                {files.map((file) => (
                  <div key={file.id} className="flex items-center justify-between bg-gray-800/50 rounded-xl px-4 py-4">
                    <div className="flex-1 min-w-0 pr-4">
                      <p className="text-white font-medium truncate">{file.filename}</p>
                      <p className="text-gray-400 text-sm mt-1">{formatBytes(file.file_size)}</p>
                    </div>
                    <button
                      onClick={() => downloadFile(file)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 flex-shrink-0"
                    >
                      Download
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            <button
              onClick={downloadAllAsZip}
              disabled={downloading}
              className="w-full bg-gray-800 hover:bg-gray-700 text-white px-6 py-4.5 rounded-2xl font-semibold transition-all duration-300 border border-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {downloading ? '⏳ Creating ZIP...' : '📦 Download all as ZIP'}
            </button>
          </div>
        )}

        <div className="mt-10 text-center">
          <button
            onClick={() => router.push('/')}
            className="text-gray-500 hover:text-white transition-colors font-medium"
          >
            ← Back to upload
          </button>
        </div>
      </div>
    </div>
  );
}
