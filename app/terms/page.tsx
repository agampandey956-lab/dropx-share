'use client';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] flex flex-col items-center py-12 px-4 md:px-6">
      <div className="max-w-3xl w-full">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Terms & Conditions
        </h1>
        <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8 md:p-10 shadow-2xl">
          <p className="text-gray-400 mb-6 text-sm">Last Updated: June 2026</p>

          <h2 className="text-2xl font-semibold text-white mb-4">1. Acceptance of Terms</h2>
          <p className="text-gray-300 mb-6 leading-relaxed">
            By accessing and using DropX, you agree to be bound by these Terms & Conditions and our Privacy Policy. If you do not agree to these terms, please do not use our service.
          </p>

          <h2 className="text-2xl font-semibold text-white mb-4">2. Use of Service</h2>
          <p className="text-gray-300 mb-6 leading-relaxed">
            DropX provides a simple file sharing service. You may use our service to share files with others, provided that you own or have the necessary rights to share those files.
          </p>

          <h2 className="text-2xl font-semibold text-white mb-4">3. Prohibited Content</h2>
          <p className="text-gray-300 mb-6 leading-relaxed">
            You may not share any content that is illegal, harmful, threatening, abusive, harassing, defamatory, vulgar, obscene, invasive of another's privacy, or otherwise objectionable.
          </p>

          <h2 className="text-2xl font-semibold text-white mb-4">4. Disclaimer of Warranties</h2>
          <p className="text-gray-300 mb-6 leading-relaxed">
            DropX is provided "as is" without any warranties, express or implied. We do not warrant that the service will be uninterrupted, error-free, or secure.
          </p>

          <h2 className="text-2xl font-semibold text-white mb-4">5. Limitation of Liability</h2>
          <p className="text-gray-300 mb-6 leading-relaxed">
            In no event shall DropX be liable for any indirect, incidental, special, consequential, or punitive damages arising out of your use of the service.
          </p>

          <h2 className="text-2xl font-semibold text-white mb-4">6. Changes to Terms</h2>
          <p className="text-gray-300 mb-6 leading-relaxed">
            We reserve the right to modify these terms at any time. Your continued use of the service after changes are posted constitutes your acceptance of the new terms.
          </p>

          <h2 className="text-2xl font-semibold text-white mb-4">7. Termination</h2>
          <p className="text-gray-300 leading-relaxed">
            We reserve the right to terminate or suspend access to our service for any reason, without notice, at our sole discretion.
          </p>
        </div>
      </div>
    </div>
  );
}
