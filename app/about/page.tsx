'use client';

import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] flex flex-col items-center py-12 px-4 md:px-6">
      <div className="max-w-3xl w-full">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          About DropX
        </h1>
        <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8 md:p-10 shadow-2xl">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Welcome to <span className="text-white font-semibold">DropX</span>, the simplest and fastest way to share files with anyone, anywhere!
          </p>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            We believe that file sharing shouldn't be complicated. With DropX, you don't need to sign up, log in, or install any software. Just upload your files, get a share code, and send it to your friends, colleagues, or anyone you want to share with!
          </p>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            <span className="text-white font-semibold">File Limits:</span> Max 100MB per file, 1GB total.
          </p>
          <h2 className="text-2xl font-semibold text-white mb-4 mt-8">How It Works</h2>
          <div className="space-y-4 mb-8">
            <div className="flex items-start gap-4 bg-gray-800/50 rounded-xl p-5">
              <div className="flex-shrink-0 w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">1</div>
              <div>
                <h3 className="text-white font-semibold mb-1">Upload Your Files</h3>
                <p className="text-gray-400">Drag and drop your files or browse to select them from your device.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 bg-gray-800/50 rounded-xl p-5">
              <div className="flex-shrink-0 w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">2</div>
              <div>
                <h3 className="text-white font-semibold mb-1">Get Your Share Code</h3>
                <p className="text-gray-400">We generate a unique 4-character code that you can share with anyone.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 bg-gray-800/50 rounded-xl p-5">
              <div className="flex-shrink-0 w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold">3</div>
              <div>
                <h3 className="text-white font-semibold mb-1">Download Files</h3>
                <p className="text-gray-400">Recipients enter the code on our website and download your files instantly.</p>
              </div>
            </div>
          </div>
          <div className="text-center pt-6 border-t border-gray-700">
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl active:scale-98"
            >
              Start Sharing Files
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
