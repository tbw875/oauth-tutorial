'use client';

import Image from "next/image";
import { useEffect, useState } from "react";

export default function WelcomePage() {
  const [userInfo, setUserInfo] = useState<{
    name?: string;
    email?: string;
    picture?: string;
  } | null>(null);

  useEffect(() => {
    // Get the token from localStorage
    const token = localStorage.getItem("auth_token");
    
    if (token) {
      try {
        // Decode the JWT token (this is safe to do on client-side for display purposes)
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUserInfo({
          name: payload.name,
          email: payload.email,
          picture: payload.picture
        });
      } catch (error) {
        console.error("Error decoding token:", error);
      }
    }
  }, []);
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 text-green-600">
            Welcome! 🎉
          </h1>
          {userInfo ? (
            <div className="mb-8">
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-4">
                Welcome back, <span className="font-semibold">{userInfo.name}</span>!
              </p>
              <p className="text-lg text-gray-500 dark:text-gray-400">
                {userInfo.email}
              </p>
            </div>
          ) : (
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              You have successfully authenticated with Google
            </p>
          )}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 max-w-md w-full">
          <div className="flex items-center justify-center mb-6">
            <Image
              className="dark:invert"
              src="/next.svg"
              alt="Next.js logo"
              width={120}
              height={25}
              priority
            />
          </div>
          
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
              Authentication Successful
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              You are now logged in and can access protected content.
            </p>
            
            <div className="space-y-3">
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                <p className="text-green-800 dark:text-green-200 text-sm">
                  ✅ Your Google account has been verified
                </p>
              </div>
              
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <p className="text-blue-800 dark:text-blue-200 text-sm">
                  🔐 You have access to protected routes
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <a
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
            href="/"
          >
            ← Back to Home
          </a>
          <button
            className="rounded-full border border-solid border-red-200 dark:border-red-800 transition-colors flex items-center justify-center hover:bg-red-50 dark:hover:bg-red-900/20 font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto"
            onClick={() => {
              // Clear the auth token
              localStorage.removeItem("auth_token");
              // Redirect to home page
              window.location.href = "/";
            }}
          >
            Logout
          </button>
        </div>
      </main>
      
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          OAuth Tutorial - Welcome Page
        </p>
      </footer>
    </div>
  );
} 