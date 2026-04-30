import { Search, MapPin, Star, ChevronLeft, Filter } from 'lucide-react'
import Link from 'next/link'

const DUMMY_FACILITIES = [
  {
    id: 1,
    name: 'Padel Club Downtown',
    address: '123 Main St, City Center',
    distance: '1.2 km',
    rating: 4.8,
    reviews: 124,
    courts: 8,
    image: 'https://images.unsplash.com/photo-1627503112674-60193933c0bd?auto=format&fit=crop&q=80&w=600&h=400',
    pricePerHour: '$30',
  },
  {
    id: 2,
    name: 'Sunrise Padel Arena',
    address: '45 Beach Road, Coastline',
    distance: '3.5 km',
    rating: 4.9,
    reviews: 89,
    courts: 12,
    image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34e8?auto=format&fit=crop&q=80&w=600&h=400',
    pricePerHour: '$40',
  },
  {
    id: 3,
    name: 'Greenwich Sports Center',
    address: '88 Park Ave, Northside',
    distance: '5.0 km',
    rating: 4.5,
    reviews: 56,
    courts: 4,
    image: 'https://images.unsplash.com/photo-1560012117-74070a255018?auto=format&fit=crop&q=80&w=600&h=400',
    pricePerHour: '$25',
  }
]

export default function FacilitiesPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-800 p-4">
        <div className="flex items-center gap-3 max-w-md mx-auto">
          <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-neutral-800 transition-colors">
            <ChevronLeft size={24} className="text-neutral-300" />
          </Link>
          <h1 className="text-xl font-bold tracking-tight text-white flex-1">
            Facilities
          </h1>
        </div>
      </header>

      <main className="max-w-md mx-auto p-4 space-y-6 mt-2">
        {/* Search & Filter */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={18} />
            <input 
              type="text" 
              placeholder="Search clubs or locations..." 
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl py-3 pl-10 pr-4 text-sm text-neutral-100 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>
          <button className="bg-neutral-900 border border-neutral-800 rounded-xl p-3 flex items-center justify-center text-neutral-400 hover:text-white transition-colors">
            <Filter size={20} />
          </button>
        </div>

        {/* Facility List */}
        <section className="space-y-4">
          {DUMMY_FACILITIES.map((facility) => (
            <Link href={`/facilities/${facility.id}`} key={facility.id} className="block bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden hover:border-neutral-700 transition-colors group">
              <div className="h-40 w-full relative bg-neutral-800">
                <img 
                  src={facility.image} 
                  alt={facility.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-neutral-950/80 backdrop-blur-sm px-2 py-1 rounded-md flex items-center text-xs font-medium text-emerald-400">
                  <Star size={12} className="mr-1 fill-emerald-400" />
                  {facility.rating} ({facility.reviews})
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-neutral-100">{facility.name}</h3>
                  <div className="text-emerald-400 font-semibold">{facility.pricePerHour}<span className="text-neutral-500 text-xs font-normal">/hr</span></div>
                </div>
                
                <div className="flex items-center text-neutral-400 text-sm mb-3">
                  <MapPin size={14} className="mr-1.5 flex-shrink-0" />
                  <span className="truncate">{facility.address}</span>
                  <span className="mx-2 text-neutral-700">•</span>
                  <span className="flex-shrink-0">{facility.distance}</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="bg-neutral-950 border border-neutral-800 px-3 py-1.5 rounded-lg text-xs font-medium text-neutral-300">
                    {facility.courts} Courts
                  </div>
                  <div className="bg-neutral-950 border border-neutral-800 px-3 py-1.5 rounded-lg text-xs font-medium text-neutral-300">
                    Indoor & Outdoor
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </section>
      </main>
    </div>
  )
}
