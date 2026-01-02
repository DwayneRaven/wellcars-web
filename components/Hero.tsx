
import React, { useState } from 'react';
import { Page, NavigateToOptions } from '../App';

interface HeroProps {
  navigateTo: (page: Page, options?: NavigateToOptions) => void;
}

const Hero: React.FC<HeroProps> = ({ navigateTo }) => {
  const [adLink, setAdLink] = useState('');
  const [error, setError] = useState('');

  const isValidUrl = (url: string) => {
    try {
      new URL(url);
      return url.startsWith('http://') || url.startsWith('https://');
    } catch (_) {
      return false;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValidUrl(adLink)) {
      navigateTo('contact', { data: { adUrl: adLink } });
      setError('');
    } else {
      setError('Prosím, vložte platný link inzerátu (napr. https://...).');
    }
  };

  return (
    <section className="relative h-[70vh] md:h-[80vh] flex items-center justify-center text-center text-white">
      <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://picsum.photos/1920/1080?grayscale&blur=2')" }}
      ></div>
      
      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 animate-fade-in-down">
          Vaše vysnívané auto z dovozu
        </h1>
        <p className="text-lg md:text-2xl text-gray-200 mb-8 max-w-3xl animate-fade-in-up">
          Jednoducho, bezpečne a za najlepšiu cenu. Nájdeme pre vás ideálne vozidlo z Nemecka a celej EÚ.
        </p>
        <div className="w-full max-w-2xl bg-white/10 backdrop-blur-sm p-4 rounded-lg shadow-2xl">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3">
            <input 
              type="text" 
              value={adLink}
              onChange={(e) => {
                setAdLink(e.target.value);
                if (error) setError('');
              }}
              placeholder="Vložte link na inzerát (napr. z mobile.de)"
              className={`w-full sm:flex-grow px-4 py-3 bg-gray-700 bg-opacity-50 text-white placeholder-gray-400 border rounded-md focus:outline-none focus:ring-2 transition ${error ? 'border-red-500 ring-red-500' : 'border-gray-600 focus:ring-brand-blue'}`}
            />
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3 bg-brand-blue text-white font-bold rounded-md hover:bg-blue-600 transition-all duration-300 transform hover:scale-105 whitespace-nowrap"
            >
              Vložiť Link Inzerátu
            </button>
          </form>
           {error && <p className="text-red-400 text-sm mt-2 text-left">{error}</p>}
        </div>
      </div>
    </section>
  );
};

export default Hero;
