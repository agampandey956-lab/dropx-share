'use client';

import { useState } from "react";

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Do I need to create an account to use DropX?",
      answer: "No! DropX is completely free and doesn't require any account or login. You can start sharing files immediately!"
    },
    {
      question: "What file types can I share?",
      answer: "You can share any file type including documents, images, videos, music, zip files, and more. Please note that we do not allow sharing of illegal or harmful content."
    },
    {
      question: "How long are my files stored?",
      answer: "Files are stored securely in our cloud storage. Currently, we do not automatically delete files. However, we reserve the right to remove content that violates our terms of service."
    },
    {
      question: "Is DropX free to use?",
      answer: "Yes! DropX is completely free for everyone to use as much as you want."
    },
    {
      question: "Can I share multiple files at once?",
      answer: "Absolutely! You can select and upload multiple files in one go, and they will all be available with the same share code."
    },
    {
      question: "Is my data secure?",
      answer: "We take security seriously. Files are stored securely in encrypted storage, and share codes are unique and random."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] flex flex-col items-center py-12 px-4 md:px-6">
      <div className="max-w-3xl w-full">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-10 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Frequently Asked Questions
        </h1>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl overflow-hidden shadow-lg"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between px-6 py-5 text-left transition-all duration-300"
              >
                <span className="text-white font-semibold text-lg">{faq.question}</span>
                <span className={`text-2xl transition-transform duration-300 text-blue-400`}>
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5 text-gray-300 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
