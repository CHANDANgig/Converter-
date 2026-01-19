import React from 'react';
import ConverterCard from './components/ConverterCard';
import { VideoPlatform } from './types';

function App() {
  return (
    <div className="container mx-auto p-6 bg-white shadow-xl rounded-lg max-w-screen-lg">
      <header className="text-center mb-10">
        <h1 className="text-5xl font-extrabold text-gray-900 leading-tight mb-4">
          CONVERTER
        </h1>
        <p className="text-xl text-gray-600">
          Your one-stop solution to convert YouTube and Instagram videos to MP3 (simulated).
        </p>
      </header>

      <main className="flex flex-col md:flex-row justify-center items-center md:items-start gap-8">
        {/* YouTube Converter Card */}
        <ConverterCard
          platform={VideoPlatform.YouTube}
          icon="▶️" // YouTube Play icon
        />

        {/* Instagram Converter Card */}
        <ConverterCard
          platform={VideoPlatform.Instagram}
          icon="📸" // Instagram Camera icon
        />
      </main>

      <footer className="text-center mt-12 text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} CONVERTER. All rights reserved.</p>
        <p>Powered by simulated AI conversions.</p>
        <p className="mt-2">
          <a 
            href="https://ai.google.dev/gemini-api/docs/billing" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-blue-500 hover:underline"
          >
            Billing information for Gemini API
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;