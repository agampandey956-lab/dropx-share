'use client';

import { useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { formatBytes } from '@/lib/utils';
import { useRouter } from 'next/navigation';

const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB per file
const MAX_TOTAL_SIZE = 1024 * 1024 * 1024; // 1GB total

export default function Home() {
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [shareCode, setShareCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const router = useRouter();

  const validateFiles = (selectedFiles: File[]) => {
    setErrorMessage(null);
    
    for (const file of selectedFiles) {
      if (file.size > MAX_FILE_SIZE) {
        setErrorMessage(`${file.name} is too large. Max file size is 100MB.`);
        return false;
      }
    }

    const totalSize = selectedFiles.reduce((acc, file) => acc + file.size, 0);
    if (totalSize > MAX_TOTAL_SIZE) {
      setErrorMessage(`Total file size is too large. Max total size is 1GB.`);
      return false;
    }

    return true;
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const droppedFiles = Array.from(e.dataTransfer.files);
    if (validateFiles(droppedFiles)) {
      setFiles(droppedFiles);
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      if (validateFiles(selectedFiles)) {
        setFiles(selectedFiles);
      }
    }
  };

  const handleUpload = async () => {
    if (files.length === 0) return;
    
    setUploading(true);
    setProgress(0);
    setErrorMessage(null);

    try {
      const uploadedFiles = [];
      
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const fileExt = file.name.split('.').pop();
        const filePath = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from('dropx-files')
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        uploadedFiles.push({
          filename: file.name,
          file_size: file.size,
          storage_path: filePath,
        });

        setProgress(Math.round(((i + 1) / files.length) * 100));
      }

      const response = await fetch('/api/shares', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ files: uploadedFiles }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);

      setShareCode(data.code);
    } catch (error) {
      console.error('Error uploading:', error);
      setErrorMessage('Error uploading files. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const copyToClipboard = async () => {
    if (shareCode) {
      await navigator.clipboard.writeText(shareCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (shareCode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8 shadow-2xl">
          <h2 className="text-2xl font-semibold text-white mb-2 text-center">Share Code</h2>
          <div className="text-center mb-8">
            <div className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-1">
              <div className="bg-gray-900 rounded-xl px-8 py-6">
                <span className="text-5xl md:text-6xl font-black text-white tracking-widest">{shareCode}</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <button
              onClick={copyToClipboard}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl active:scale-98"
            >
              {copied ? '✓ Copied!' : 'Copy Code'}
            </button>
            
            <button
              onClick={() => router.push(`/${shareCode}`)}
              className="w-full bg-gray-800 hover:bg-gray-700 text-white px-6 py-4 rounded-2xl font-semibold transition-all duration-300 border border-gray-600"
            >
              Go to Download Page
            </button>
            
            <p className="text-gray-400 text-center text-sm pt-4">
              Anyone can download using this code at {typeof window !== 'undefined' ? window.location.host : 'dropx.app'}
            </p>
            
            <button
              onClick={() => window.location.reload()}
              className="w-full mt-2 text-gray-500 hover:text-white transition-colors py-3"
            >
              ← Share another file
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] flex flex-col items-center justify-center p-4 md:p-6">
      <div className="mb-8 md:mb-12 text-center max-w-md w-full">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">DropX</h1>
        <p className="text-gray-400 text-lg">Share files instantly</p>
        <button
          onClick={() => router.push('/download')}
          className="mt-6 inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-5 py-3 rounded-xl font-semibold transition-all duration-300 border border-gray-600 hover:border-gray-500 shadow-lg hover:shadow-xl active:scale-98"
        >
          <span>Or download files with a code</span>
          <span className="text-lg">→</span>
        </button>
      </div>

      <div className="w-full max-w-2xl">
        {errorMessage && (
          <div className="w-full mb-4 bg-red-500/10 border border-red-500/30 rounded-2xl p-4 text-red-400 flex items-center gap-3">
            <span className="text-2xl">⚠️</span>
            {errorMessage}
            <button
              onClick={() => setErrorMessage(null)}
              className="ml-auto hover:text-red-300 text-xl"
            >
              ×
            </button>
          </div>
        )}

        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          className="border-2 border-dashed border-gray-600 rounded-3xl p-8 md:p-12 text-center hover:border-gray-400 transition-all duration-300 cursor-pointer bg-gray-900/30 backdrop-blur-sm"
          onClick={() => document.getElementById('file-input')?.click()}
        >
          <input
            id="file-input"
            type="file"
            multiple
            className="hidden"
            onChange={handleFileSelect}
          />
          {files.length === 0 ? (
            <div>
              <div className="text-5xl mb-6">📁</div>
              <p className="text-xl md:text-2xl text-gray-300 mb-3 font-medium">Drag & drop files here</p>
              <p className="text-gray-500 mb-4">or click to browse</p>
              <p className="text-gray-500 text-sm">
                Max file size: <span className="text-blue-400 font-medium">100MB per file</span>, <span className="text-blue-400 font-medium">1GB total</span>
              </p>
            </div>
          ) : (
            <div className="text-left">
              <p className="text-white text-lg font-semibold mb-5 flex items-center gap-2">
                <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm font-medium">{files.length}</span>
                file{files.length > 1 ? 's' : ''} selected
                <span className="ml-auto text-sm text-gray-400">
                  Total: {formatBytes(files.reduce((acc, f) => acc + f.size, 0))}
                </span>
              </p>
              <div className="space-y-2 max-h-52 overflow-y-auto pr-2">
                {files.map((file, idx) => (
                  <div key={idx} className="flex justify-between items-center bg-gray-800/50 rounded-xl px-4 py-3">
                    <span className="text-gray-200 truncate pr-2">{file.name}</span>
                    <span className="text-gray-400 text-sm font-medium flex-shrink-0">{formatBytes(file.size)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {uploading && (
          <div className="mt-6 bg-gray-900/50 backdrop-blur rounded-2xl p-6 border border-gray-700/50">
            <div className="flex justify-between items-center mb-3">
              <span className="text-gray-300 font-medium">Uploading...</span>
              <span className="text-blue-400 font-semibold">{progress}%</span>
            </div>
            <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {files.length > 0 && !uploading && (
          <button
            onClick={handleUpload}
            className="w-full mt-8 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-5 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl active:scale-98"
          >
            Generate Share Link
          </button>
        )}
      </div>
    </div>
  );
}
