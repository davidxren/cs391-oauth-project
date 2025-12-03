'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import type { GitHubUser } from './types/user';

function HomeContent() {
  const searchParams = useSearchParams();
  const userParam = searchParams.get('user');
  const user: GitHubUser | null = userParam ? JSON.parse(userParam) : null;

  const handleSignOut = () => {
    window.location.href = '/';
  };

  if (user) {
    return (
      <main className="min-h-screen bg-white py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="border border-gray-200 rounded-lg p-6 mb-6">
            <div className="flex items-start gap-6">
              <img 
                src={user.avatar_url} 
                alt="Profile"
                className="w-24 h-24 rounded-full border-2 border-gray-200"
              />
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-black mb-1">
                  {user.name || user.login}
                </h1>
                <p className="text-gray-700 text-lg mb-3">@{user.login}</p>
                {user.bio && <p className="text-black mb-3">{user.bio}</p>}
                {user.email && <p className="text-black">{user.email}</p>}
              </div>
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-semibold text-black mb-4">GitHub Stats</h2>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-black">{user.public_repos}</div>
                <div className="text-gray-700 text-sm">Repositories</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-black">{user.followers}</div>
                <div className="text-gray-700 text-sm">Followers</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-black">{user.following}</div>
                <div className="text-gray-700 text-sm">Following</div>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleSignOut}
              className="px-8 py-3 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition font-medium"
            >
              Sign Out
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <h1 className="text-4xl font-bold text-black mb-2">OAuth Mini Project</h1>
        <p className="text-gray-700 mb-8">Sign in below to look at your GitHub profile</p>
        <a 
          href="/api/auth/login"
          className="block w-full bg-blue-400 text-white text-center py-4 rounded-lg font-semibold hover:bg-blue-500 transition"
        >
          Sign in with GitHub
        </a>
        <p className="text-center text-gray-600 text-sm mt-6">CS391 David Ren</p>
      </div>
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><p className="text-gray-500">Loading...</p></div>}>
      <HomeContent />
    </Suspense>
  );
}