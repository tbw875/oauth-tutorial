import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            OAuth Tutorial
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Welcome to the Google OAuth tutorial
          </p>
        </div>
        <div className="mt-8 space-y-6">
          <div>
            <Link 
              href="/index.html"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Go to OAuth Login
            </Link>
          </div>
          <div>
            <Link 
              href="/welcome"
              className="group relative w-full flex justify-center py-2 px-4 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Go to Welcome Page
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
