import { Link } from 'react-router-dom';
import { Globe, Building2, MessageCircle, Users, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HomePage() {
  const features = [
    {
      icon: Globe,
      title: 'Tourism & Culture',
      description: 'Explore 10 priority Indian states with detailed guides on places, food, customs, and cultural norms.',
      link: '/tourism',
      image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWolMjBtYWhhbCUyMGluZGlhfGVufDF8fHx8MTc2ODA0MTM3Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      icon: Building2,
      title: 'Office & Professional Culture',
      description: 'Navigate workplace differences between India and Korea with practical scenarios and safe actions.',
      link: '/office-culture',
      image: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB0ZWFtd29ya3xlbnwxfHx8fDE3NjgwNDcwNjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      icon: MessageCircle,
      title: 'Ask Vivek & Mr. Yu',
      description: 'Get answers to your cultural questions from our AI guides representing India and Korea.',
      link: '/chatbot',
      image: 'https://images.unsplash.com/photo-1767603308303-516e5afc23b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMGV4Y2hhbmdlJTIwcGVvcGxlfGVufDF8fHx8MTc2ODEzMjIxNXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      icon: Users,
      title: 'Community Connection',
      description: 'Join topic-based rooms for real cultural exchange with moderated Q&A and scheduled sessions.',
      link: '/community',
      image: 'https://images.unsplash.com/photo-1548115184-bc6544d06a58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrb3JlYSUyMHNlb3VsfGVufDF8fHx8MTc2ODEzMjIxNXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl mb-6">
              India ⇄ Korea Cultural Bridge
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-indigo-100 max-w-3xl mx-auto">
              Your trusted platform for cultural exchange, workplace guidance, and authentic connections between India and Korea
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link
                to="/tourism"
                className="bg-white text-indigo-600 px-8 py-3 rounded-lg hover:bg-indigo-50 transition-colors inline-flex items-center gap-2"
              >
                Explore Culture
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/chatbot"
                className="bg-indigo-700 text-white px-8 py-3 rounded-lg hover:bg-indigo-800 transition-colors inline-flex items-center gap-2"
              >
                Ask Questions
                <MessageCircle className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl mb-4 text-gray-900">Explore Our Features</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Building trust through knowledge and authentic connections
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link
                key={feature.title}
                to={feature.link}
                className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all"
              >
                <div className="aspect-video relative overflow-hidden">
                  <ImageWithFallback
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl mb-2 text-gray-900 group-hover:text-indigo-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{feature.description}</p>
                  <span className="text-indigo-600 inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Learn more
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Trust Section */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl mb-4 text-gray-900">Why Trust Us?</h2>
            <div className="grid md:grid-cols-3 gap-8 mt-8">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-3xl mb-2">📚</div>
                <h3 className="text-lg mb-2 text-gray-900">Comprehensive</h3>
                <p className="text-gray-600">Detailed guides covering all aspects of cultural exchange</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-3xl mb-2">🔒</div>
                <h3 className="text-lg mb-2 text-gray-900">Safe & Moderated</h3>
                <p className="text-gray-600">Verified profiles and moderated community interactions</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-3xl mb-2">🌏</div>
                <h3 className="text-lg mb-2 text-gray-900">Authentic</h3>
                <p className="text-gray-600">Real insights from cultural experts and community members</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
