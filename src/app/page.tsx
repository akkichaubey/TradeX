import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-indigo-800">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Stock Analysis Platform
          </h1>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Advanced stock research, screening, and options analysis powered by Angel One API
          </p>
          
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <Link
              href="/login"
              className="inline-block bg-white text-blue-800 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition duration-200"
            >
              Get Started
            </Link>
            <Link
              href="/dashboard"
              className="inline-block border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-800 transition duration-200"
            >
              View Demo
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-semibold mb-3">Stock Screening</h3>
            <p className="text-gray-600">Advanced filters to find stocks based on technical indicators and fundamentals</p>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-semibold mb-3">Options Analysis</h3>
            <p className="text-gray-600">Complete options chain analysis with Greeks and volatility metrics</p>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-semibold mb-3">Real-time Data</h3>
            <p className="text-gray-600">Live market data powered by Angel One API with real-time updates</p>
          </div>
        </div>
      </div>
    </div>
  );
}