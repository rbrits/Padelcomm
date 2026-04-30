import { ChevronLeft, Calendar as CalendarIcon, Clock, CreditCard, ShieldCheck } from 'lucide-react'
import Link from 'next/link'

export default function BookingCheckout({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-800 p-4">
        <div className="flex items-center gap-3 max-w-md mx-auto">
          <Link href="/facilities" className="p-2 -ml-2 rounded-full hover:bg-neutral-800 transition-colors">
            <ChevronLeft size={24} className="text-neutral-300" />
          </Link>
          <h1 className="text-xl font-bold tracking-tight text-white flex-1">
            Confirm Booking
          </h1>
        </div>
      </header>

      <main className="max-w-md mx-auto p-4 space-y-6 mt-2">
        {/* Summary Card */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5">
          <h2 className="font-semibold text-lg text-white mb-4">Padel Club Downtown</h2>
          
          <div className="space-y-3">
            <div className="flex items-center text-neutral-300">
              <CalendarIcon size={18} className="mr-3 text-emerald-500" />
              <span>Friday, Nov 12, 2026</span>
            </div>
            <div className="flex items-center text-neutral-300">
              <Clock size={18} className="mr-3 text-emerald-500" />
              <span>18:00 - 19:30 (90 min)</span>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-neutral-800 mt-4">
              <span className="text-neutral-400">Court Fee</span>
              <span className="font-medium text-white">$45.00</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-neutral-400">Service Fee</span>
              <span className="font-medium text-white">$2.50</span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-neutral-800 mt-2">
              <span className="font-semibold text-white">Total</span>
              <span className="font-bold text-xl text-emerald-400">$47.50</span>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div>
          <h3 className="font-semibold text-white mb-3 px-1">Payment Method</h3>
          <div className="bg-neutral-900 border border-emerald-500/50 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-neutral-950 p-2 rounded-lg border border-neutral-800">
                <CreditCard size={20} className="text-emerald-400" />
              </div>
              <div>
                <div className="font-medium text-white">Apple Pay</div>
                <div className="text-xs text-neutral-500">Connected</div>
              </div>
            </div>
            <div className="w-4 h-4 rounded-full border-4 border-emerald-500 bg-neutral-950"></div>
          </div>
        </div>
      </main>

      {/* Checkout Footer */}
      <div className="fixed bottom-0 w-full bg-neutral-900 border-t border-neutral-800 p-4 pb-safe">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-center gap-1.5 text-xs text-neutral-500 mb-3">
            <ShieldCheck size={14} className="text-emerald-500" />
            Secure checkout powered by Stripe
          </div>
          <button className="w-full bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold py-4 rounded-xl transition-all shadow-lg shadow-emerald-500/20">
            Pay $47.50 & Book
          </button>
        </div>
      </div>
    </div>
  )
}
