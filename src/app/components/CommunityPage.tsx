import { useState } from 'react';
import { Users, Calendar, MessageSquare, Video, Shield, TrendingUp } from 'lucide-react';

interface Room {
  id: string;
  title: string;
  category: 'office' | 'travel' | 'culture';
  description: string;
  members: number;
  activeNow: number;
  icon: string;
}

interface Session {
  id: string;
  title: string;
  date: string;
  time: string;
  type: 'audio' | 'text';
  host: string;
  participants: number;
  maxParticipants: number;
}

const rooms: Room[] = [
  {
    id: '1',
    title: 'Office Life India ↔ Korea',
    category: 'office',
    description: 'Share experiences, ask questions about workplace culture, hierarchy, and daily office interactions.',
    members: 1247,
    activeNow: 23,
    icon: '💼',
  },
  {
    id: '2',
    title: 'Travel Help & Tips',
    category: 'travel',
    description: 'Get and give travel advice, share hidden gems, ask about transportation and accommodation.',
    members: 892,
    activeNow: 15,
    icon: '✈️',
  },
  {
    id: '3',
    title: 'Food & Dietary Questions',
    category: 'culture',
    description: 'Discuss food preferences, dietary restrictions, restaurant recommendations, and cooking tips.',
    members: 1456,
    activeNow: 31,
    icon: '🍜',
  },
  {
    id: '4',
    title: 'Language Exchange',
    category: 'culture',
    description: 'Practice Hindi, Tamil, Korean, or English. Help each other learn basic phrases and professional terms.',
    members: 2103,
    activeNow: 47,
    icon: '🗣️',
  },
  {
    id: '5',
    title: 'Business Etiquette Q&A',
    category: 'office',
    description: 'Questions about meetings, emails, negotiations, and professional relationships in India and Korea.',
    members: 654,
    activeNow: 12,
    icon: '🤝',
  },
  {
    id: '6',
    title: 'Festival & Celebrations',
    category: 'culture',
    description: 'Learn about Diwali, Holi, Chuseok, Seollal and other festivals. Share celebration experiences.',
    members: 987,
    activeNow: 19,
    icon: '🎉',
  },
];

const upcomingSessions: Session[] = [
  {
    id: '1',
    title: 'Korean Office Culture 101',
    date: '2026-01-15',
    time: '18:00 IST',
    type: 'audio',
    host: 'Mr. Kim (Seoul)',
    participants: 24,
    maxParticipants: 50,
  },
  {
    id: '2',
    title: 'Navigating Indian Festivals in Office',
    date: '2026-01-16',
    time: '14:00 KST',
    type: 'text',
    host: 'Priya (Mumbai)',
    participants: 31,
    maxParticipants: 100,
  },
  {
    id: '3',
    title: 'Tech Industry: India vs Korea',
    date: '2026-01-17',
    time: '20:00 IST',
    type: 'audio',
    host: 'Rahul & Ji-hoon',
    participants: 15,
    maxParticipants: 30,
  },
];

export function CommunityPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredRooms = selectedCategory
    ? rooms.filter(r => r.category === selectedCategory)
    : rooms;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Users className="h-10 w-10" />
            <h1 className="text-4xl md:text-5xl">Community Connection</h1>
          </div>
          <p className="text-xl text-green-100 max-w-3xl">
            Join topic-based rooms for authentic cultural exchange, Q&A sessions, and scheduled audio conversations - all moderated for safety
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Safety Notice */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
          <div className="flex items-start gap-3">
            <Shield className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-lg mb-2 text-gray-900">Safe & Moderated Community</h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• All users have verified profiles</li>
                <li>• Active moderation and clear conduct guidelines</li>
                <li>• Report and block features available</li>
                <li>• No dating-first positioning - focused on cultural exchange</li>
                <li>• Privacy protection - no PII collection</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <h2 className="text-xl mb-4 text-gray-900">Browse by Topic</h2>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedCategory === null
                  ? 'bg-teal-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              All Rooms
            </button>
            <button
              onClick={() => setSelectedCategory('office')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedCategory === 'office'
                  ? 'bg-teal-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              💼 Office Life
            </button>
            <button
              onClick={() => setSelectedCategory('travel')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedCategory === 'travel'
                  ? 'bg-teal-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              ✈️ Travel Help
            </button>
            <button
              onClick={() => setSelectedCategory('culture')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedCategory === 'culture'
                  ? 'bg-teal-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              🎭 Culture Questions
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Rooms */}
          <div className="lg:col-span-2">
            <h2 className="text-xl mb-4 text-gray-900">Topic-Based Rooms</h2>
            <div className="space-y-4">
              {filteredRooms.map((room) => (
                <div
                  key={room.id}
                  className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{room.icon}</span>
                      <div>
                        <h3 className="text-lg text-gray-900">{room.title}</h3>
                        <p className="text-sm text-gray-600">{room.description}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{room.members.toLocaleString()} members</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="h-4 w-4 text-green-600" />
                      <span className="text-green-600">{room.activeNow} active now</span>
                    </div>
                  </div>

                  <button className="w-full bg-teal-600 text-white py-2 rounded-lg hover:bg-teal-700 transition-colors">
                    Join Room
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Sessions */}
          <div>
            <h2 className="text-xl mb-4 text-gray-900">Upcoming Sessions</h2>
            <div className="space-y-4">
              {upcomingSessions.map((session) => (
                <div
                  key={session.id}
                  className="bg-white rounded-lg shadow-sm p-4"
                >
                  <h3 className="text-base text-gray-900 mb-2">{session.title}</h3>
                  
                  <div className="space-y-2 text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{session.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {session.type === 'audio' ? (
                        <Video className="h-4 w-4" />
                      ) : (
                        <MessageSquare className="h-4 w-4" />
                      )}
                      <span>{session.time} • {session.type === 'audio' ? 'Audio' : 'Text'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      <span>{session.host}</span>
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>{session.participants} joined</span>
                      <span>{session.maxParticipants} max</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-teal-600 h-2 rounded-full"
                        style={{ width: `${(session.participants / session.maxParticipants) * 100}%` }}
                      />
                    </div>
                  </div>

                  <button className="w-full bg-white border border-teal-600 text-teal-600 py-2 rounded-lg hover:bg-teal-50 transition-colors text-sm">
                    Register
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h3 className="text-sm mb-2 text-gray-900">Community Guidelines</h3>
              <ul className="space-y-1 text-xs text-gray-700">
                <li>• Be respectful and courteous</li>
                <li>• No harassment or hate speech</li>
                <li>• Stay on topic in each room</li>
                <li>• No spam or self-promotion</li>
                <li>• Protect your privacy</li>
                <li>• Report violations to moderators</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}