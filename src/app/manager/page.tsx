import { Calendar as CalendarIcon, Clock, XCircle, Plus, LayoutDashboard } from 'lucide-react'
import Link from 'next/link'

const BOOKINGS = [
  { id: 1, court: 'Court 1', time: '14:00 - 15:30', user: 'Alex P.', status: 'confirmed' },
  { id: 2, court: 'Court 2', time: '15:00 - 16:30', user: 'Maria S.', status: 'confirmed' },
  { id: 3, court: 'Court 1', time: '18:00 - 19:30', user: 'Blocked (Maintenance)', status: 'blocked' },
]

export default function ManagerDashboard() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-800 p-4">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center gap-2">
            <LayoutDashboard className="text-emerald-400" size={24} />
            <h1 className="text-xl font-bold tracking-tight text-white">
              Facility Dashboard
            </h1>
          </div>
          <div className="bg-neutral-800 text-sm font-medium px-3 py-1 rounded-full">
            Downtown Club
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 space-y-6 mt-4">
        {/* Actions */}
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-white">Today's Schedule</h2>
          <button className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-semibold py-2 px-4 rounded-xl transition-all">
            <Plus size={18} /> Block Court
          </button>
        </div>

        {/* Schedule View */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-4 border-b border-neutral-800 bg-neutral-950/50 p-4 font-medium text-neutral-400">
            <div>Court</div>
            <div>Time</div>
            <div>Player / Status</div>
            <div className="text-right">Actions</div>
          </div>
          <div className="divide-y divide-neutral-800">
            {BOOKINGS.map((booking) => (
              <div key={booking.id} className="grid grid-cols-4 p-4 items-center hover:bg-neutral-800/50 transition-colors">
                <div className="font-semibold text-neutral-200">{booking.court}</div>
                <div className="flex items-center text-neutral-400 text-sm">
                  <Clock size={14} className="mr-2 text-emerald-500" />
                  {booking.time}
                </div>
                <div className={`text-sm font-medium ${booking.status === 'blocked' ? 'text-red-400' : 'text-neutral-300'}`}>
                  {booking.user}
                </div>
                <div className="text-right flex justify-end gap-2">
                  {booking.status === 'blocked' ? (
                    <button className="text-neutral-400 hover:text-white transition-colors text-sm border border-neutral-700 px-3 py-1 rounded-lg">
                      Unblock
                    </button>
                  ) : (
                    <button className="text-red-400 hover:text-red-300 transition-colors text-sm border border-red-900/50 bg-red-950/20 px-3 py-1 rounded-lg flex items-center gap-1">
                      <XCircle size={14} /> Cancel
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
