"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function DeployedContent() {
  const searchParams = useSearchParams();
  const url = searchParams.get("url") || "https://your-portfolio.vercel.app";
  const github = searchParams.get("github") || "";

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-900 px-6">
      <div className="max-w-lg w-full text-center">
        <div className="mb-8">
          <div className="mx-auto w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-6">
            <svg
              className="w-10 h-10 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">
            Portfolio Deployed!
          </h1>
          <p className="text-zinc-400 text-lg">
            Your portfolio is now live on Vercel
          </p>
        </div>

        <div className="bg-zinc-800 rounded-2xl p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">
              Live URL
            </label>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors truncate"
            >
              {url}
            </a>
          </div>

          {github && (
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">
                GitHub Repository
              </label>
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full px-4 py-3 bg-zinc-700 hover:bg-zinc-600 text-white rounded-lg transition-colors truncate"
              >
                {github}
              </a>
            </div>
          )}

          <div className="pt-4">
            <p className="text-sm text-zinc-500">
              🎉 Your portfolio has been automatically deployed!
              <br />
              It may take a few minutes for Vercel to complete the deployment.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <a
            href="/create"
            className="text-zinc-400 hover:text-white transition-colors"
          >
            Create Another Portfolio
          </a>
        </div>
      </div>
    </div>
  );
}

export default function DeployedPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-zinc-900">
        <div className="text-white text-xl">Loading...</div>
      </div>
    }>
      <DeployedContent />
    </Suspense>
  );
}
