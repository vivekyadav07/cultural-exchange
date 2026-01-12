import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import { statesData } from '../data/statesData';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function TourismPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-orange-500 to-pink-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl mb-4">Tourism & Culture</h1>
          <p className="text-xl text-orange-100 max-w-3xl">
            Explore 10 priority Indian states with comprehensive guides on places to visit, 
            local food, cultural norms, and essential do's and don'ts
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-2xl mb-2 text-gray-900">Priority States</h2>
          <p className="text-gray-600">Click on any state to explore detailed information</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {statesData.map((state) => (
            <Link
              key={state.id}
              to={`/tourism/${state.id}`}
              className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all"
            >
              <div className="aspect-video relative overflow-hidden">
                <ImageWithFallback
                  src={state.image}
                  alt={state.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-2 text-white mb-1">
                    <MapPin className="h-5 w-5" />
                    <span className="text-sm">🇮🇳 India</span>
                  </div>
                  <h3 className="text-2xl text-white">{state.name}</h3>
                </div>
              </div>
              <div className="p-5">
                <p className="text-gray-600 mb-4 line-clamp-2">{state.description}</p>
                <span className="text-orange-600 inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  Explore details
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg mb-2 text-gray-900">💡 Why These States?</h3>
          <p className="text-gray-700">
            These 10 states represent diverse cultures, languages, cuisines, and traditions across India. 
            They're the most visited by tourists and offer a comprehensive introduction to Indian culture, 
            making them perfect for first-time visitors and those curious about India's rich heritage.
          </p>
        </div>
      </div>
    </div>
  );
}
