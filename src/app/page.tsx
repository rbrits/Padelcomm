import { Calendar, MapPin, Users, ChevronRight, PlayCircle } from 'lucide-react'
import Link from 'next/link'

const DUMMY_MATCHES = [
  {
    id: 1,
    facility: 'Padel Club Downtown',
    location: '123 Main St',
    date: 'Today, 18:00',
    level: 'Intermediate',
    players: 3,
    maxPlayers: 4,
    price: '$15',
  },
  {
    id: 2,
    facility: 'Sunrise Padel Arena',
    location: '45 Beach Road',
    date: 'Tomorrow, 09:00',
    level: 'Advanced',
    players: 2,
    maxPlayers: 4,
    price: '$20',
  },
  {
    id: 3,
    facility: 'Greenwich Sports Center',
    location: '88 Park Ave',
    date: 'Friday, 20:00',
    level: 'Beginner',
    players: 1,
    maxPlayers: 4,
    price: '$12',
  }
]

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-800 p-4">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            PadelArena
          </h1>
          <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center">
            <span className="text-sm font-medium">JD</span>
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto p-4 space-y-8 mt-4">
        
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-3xl p-6 border border-emerald-500/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
             <PlayCircle size={100} />
          </div>
          <h2 className="text-2xl font-bold mb-2 text-white">Find your next game</h2>
          <p className="text-neutral-400 mb-6 text-sm">Join an open match or create your own to find players.</p>
          <div className="flex gap-3">
            <button className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-neutral-950 font-semibold py-3 px-4 rounded-xl transition-all">
              Create Match
            </button>
            <Link href="/facilities" className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-white font-medium py-3 px-4 rounded-xl transition-all text-center">
              Book Court
            </Link>
          </div>
        </section>

        {/* Filter/Tabs */}
        <div className="flex items-center gap-4 border-b border-neutral-800 pb-2">
          <button className="text-emerald-400 font-medium border-b-2 border-emerald-400 pb-2 px-1">Upcoming Matches</button>
          <button className="text-neutral-500 font-medium pb-2 px-1 hover:text-neutral-300">My Games</button>
        </div>

        {/* Feed */}
        <section className="space-y-4">
          {DUMMY_MATCHES.map((match) => (
            <div key={match.id} className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 hover:border-neutral-700 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-semibold text-lg text-neutral-100">{match.facility}</h3>
                  <div className="flex items-center text-neutral-400 text-xs mt-1">
                    <MapPin size={12} className="mr-1" />
                    {match.location}
                  </div>
                </div>
                <div className="bg-neutral-800 px-2 py-1 rounded-md text-xs font-medium text-emerald-400">
                  {match.level}
                </div>
              </div>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center text-neutral-300 text-sm bg-neutral-950 px-3 py-1.5 rounded-lg border border-neutral-800">
                  <Calendar size={14} className="mr-2 text-emerald-500" />
                  {match.date}
                </div>
                <div className="flex items-center text-neutral-300 text-sm bg-neutral-950 px-3 py-1.5 rounded-lg border border-neutral-800">
                  <Users size={14} className="mr-2 text-emerald-500" />
                  {match.players}/{match.maxPlayers}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-neutral-800">
                <div className="text-neutral-400 text-sm">
                  <span className="text-white font-medium">{match.price}</span> / player
                </div>
                <button className="flex items-center text-sm font-semibold text-neutral-950 bg-emerald-500 px-4 py-2 rounded-lg hover:bg-emerald-400 transition-colors">
                  Join Match <ChevronRight size={16} className="ml-1" />
                </button>
              </div>
            </div>
          ))}
        </section>
      </main>
      
      {/* Bottom Nav */}
      <nav className="fixed bottom-0 w-full bg-neutral-950/90 backdrop-blur-lg border-t border-neutral-800 pb-safe">
        <div className="flex justify-around items-center max-w-md mx-auto p-4">
          <button className="flex flex-col items-center text-emerald-400">
            <PlayCircle size={24} />
            <span className="text-[10px] mt-1 font-medium">Matches</span>
          </button>
          <Link href="/facilities" className="flex flex-col items-center text-neutral-500 hover:text-neutral-300 transition-colors">
            <MapPin size={24} />
            <span className="text-[10px] mt-1 font-medium">Facilities</span>
          </Link>
          <button className="flex flex-col items-center text-neutral-500 hover:text-neutral-300 transition-colors">
            <Users size={24} />
            <span className="text-[10px] mt-1 font-medium">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  )
}
