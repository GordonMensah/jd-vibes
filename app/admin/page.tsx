'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  CheckCircle2,
  XCircle,
  Clock,
  MessageCircle,
  Lock,
  LogOut,
  TrendingUp,
} from 'lucide-react';

interface GuestRow {
  id: string;
  name: string;
  phone: string;
  events: {
    name: string;
    slug: string;
    rsvp_status: 'confirmed' | 'declined' | 'pending' | null;
  }[];
}

interface Stats {
  total_guests: number;
  total_rsvps: number;
  attending: number;
  declining: number;
}

const statusIcon = {
  confirmed: <CheckCircle2 size={14} className="text-green-500" />,
  declined: <XCircle size={14} className="text-gray-400" />,
  pending: <Clock size={14} className="text-amber-400" />,
};

const statusLabel = {
  confirmed: 'Confirmed',
  declined: 'Declined',
  pending: 'Pending',
};

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [pwError, setPwError] = useState('');

  const [guests, setGuests] = useState<GuestRow[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(false);

  const checkAuth = () => {
    const stored = localStorage.getItem('admin_authed');
    if (stored === 'true') setAuthed(true);
  };

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (authed) {
      setLoading(true);
      Promise.all([
        fetch('/api/admin/guests').then((r) => r.json()),
        fetch('/api/admin/stats').then((r) => r.json()),
      ])
        .then(([guestData, statsData]) => {
          setGuests(guestData || []);
          setStats(statsData || null);
        })
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [authed]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Compare against a simple hashed or plaintext env value stored in localStorage or hardcoded
    // In production, use a real auth flow. Here we check a runtime env placeholder.
    const adminPw = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin123';
    if (passwordInput === adminPw) {
      localStorage.setItem('admin_authed', 'true');
      setAuthed(true);
      setPwError('');
    } else {
      setPwError('Incorrect password. Please try again.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_authed');
    setAuthed(false);
    setPasswordInput('');
  };

  const buildWhatsAppLink = (guest: GuestRow) => {
    const phone = guest.phone.replace(/\D/g, '');
    const message = encodeURIComponent(
      `Hi ${guest.name.split(' ')[0]}! 🌹 You're invited to Jade & David's wedding on July 4, 2026. Click here to RSVP: ${typeof window !== 'undefined' ? window.location.origin : ''}/identify?token=${guest.id}`
    );
    return `https://wa.me/${phone}?text=${message}`;
  };

  if (!authed) {
    return (
      <main
        className="min-h-screen flex items-center justify-center px-4"
        style={{ background: 'linear-gradient(160deg, #FDF6F0 0%, #FAF0E6 50%, #FDE8EE 100%)' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full max-w-sm bg-white rounded-3xl overflow-hidden"
          style={{ boxShadow: '0 8px 60px rgba(190,24,93,0.12)' }}
        >
          <div className="h-2" style={{ background: 'linear-gradient(90deg, #F9A8D4, #EC4899, #FBBF24)' }} />
          <div className="px-8 py-10">
            <div className="flex justify-center mb-6">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #FDE8EE, #FAF0E6)' }}
              >
                <Lock size={24} className="text-rose-400" />
              </div>
            </div>
            <h1 className="font-playfair text-2xl font-bold text-center mb-1" style={{ color: '#BE185D' }}>
              Admin Access
            </h1>
            <p className="text-xs text-gray-400 text-center font-lato mb-7 tracking-wide">
              Jade &amp; David Wedding Dashboard
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 tracking-widest uppercase mb-2 font-lato">
                  Password
                </label>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full px-4 py-3.5 border-2 border-rose-100 rounded-2xl text-gray-800 font-lato text-sm focus:outline-none focus:border-rose-300 transition-colors"
                  style={{ backgroundColor: '#FDF6F0' }}
                />
                {pwError && (
                  <p className="text-xs text-rose-500 mt-1.5 font-lato">{pwError}</p>
                )}
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl text-white font-lato font-semibold text-sm tracking-wider"
                style={{
                  background: 'linear-gradient(135deg, #EC4899, #BE185D)',
                  boxShadow: '0 4px 16px rgba(236,72,153,0.3)',
                }}
              >
                Sign In
              </button>
            </form>
          </div>
        </motion.div>
      </main>
    );
  }

  return (
    <main
      className="min-h-screen pb-16"
      style={{ background: 'linear-gradient(160deg, #FDF6F0 0%, #FAF0E6 100%)' }}
    >
      {/* Header */}
      <div
        className="px-4 sm:px-8 py-6 border-b border-rose-100 bg-white/80 backdrop-blur sticky top-0 z-30"
        style={{ boxShadow: '0 2px 20px rgba(190,24,93,0.06)' }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-playfair font-bold text-sm"
              style={{ background: 'linear-gradient(135deg, #EC4899, #BE185D)' }}
            >
              J&amp;D
            </div>
            <div>
              <h1 className="font-playfair text-lg font-bold" style={{ color: '#BE185D' }}>
                Admin Dashboard
              </h1>
              <p className="text-xs text-gray-400 font-lato">Jade &amp; David · July 4, 2026</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-gray-400 hover:text-rose-400 transition-colors font-lato text-sm"
          >
            <LogOut size={15} />
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-8 space-y-8">
        {/* Stats */}
        {stats && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {[
              {
                label: 'Total Guests',
                value: stats.total_guests,
                icon: Users,
                color: '#EC4899',
                bg: '#FDE8EE',
              },
              {
                label: 'RSVPs Received',
                value: stats.total_rsvps,
                icon: TrendingUp,
                color: '#F59E0B',
                bg: '#FEF3C7',
              },
              {
                label: 'Attending',
                value: stats.attending,
                icon: CheckCircle2,
                color: '#10B981',
                bg: '#D1FAE5',
              },
              {
                label: 'Declining',
                value: stats.declining,
                icon: XCircle,
                color: '#6B7280',
                bg: '#F3F4F6',
              },
            ].map(({ label, value, icon: Icon, color, bg }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * i }}
                className="bg-white rounded-2xl p-5"
                style={{ boxShadow: '0 2px 20px rgba(190,24,93,0.06)' }}
              >
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs text-gray-400 font-lato font-semibold tracking-widest uppercase">{label}</p>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: bg }}>
                    <Icon size={16} style={{ color }} />
                  </div>
                </div>
                <p className="font-playfair text-3xl font-bold" style={{ color }}>{value}</p>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Guest table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl overflow-hidden"
          style={{ boxShadow: '0 4px 40px rgba(190,24,93,0.08)' }}
        >
          <div className="px-6 py-5 border-b border-rose-50 flex items-center justify-between">
            <h2 className="font-playfair text-xl font-bold" style={{ color: '#BE185D' }}>
              Guest List
            </h2>
            <span className="text-xs text-gray-400 font-lato bg-rose-50 px-3 py-1 rounded-full">
              {guests.length} guests
            </span>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{ duration: 0.8, delay: i * 0.15, repeat: Infinity }}
                    className="w-2.5 h-2.5 rounded-full bg-rose-400"
                  />
                ))}
              </div>
            </div>
          ) : guests.length === 0 ? (
            <div className="text-center py-20 text-gray-400 font-lato text-sm">
              No guests found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ background: 'linear-gradient(90deg, #FDE8EE, #FAF0E6)' }}>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-rose-500 font-lato tracking-widest uppercase whitespace-nowrap">
                      Guest
                    </th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-rose-500 font-lato tracking-widest uppercase whitespace-nowrap">
                      Phone
                    </th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-rose-500 font-lato tracking-widest uppercase whitespace-nowrap">
                      Invited Events &amp; RSVPs
                    </th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-rose-500 font-lato tracking-widest uppercase whitespace-nowrap">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rose-50">
                  {guests.map((guest, i) => (
                    <motion.tr
                      key={guest.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * i }}
                      className="hover:bg-rose-50/30 transition-colors group"
                    >
                      {/* Name */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold font-lato flex-shrink-0"
                            style={{ background: 'linear-gradient(135deg, #F9A8D4, #EC4899)' }}
                          >
                            {guest.name
                              .split(' ')
                              .slice(0, 2)
                              .map((n) => n[0])
                              .join('')
                              .toUpperCase()}
                          </div>
                          <span className="font-lato font-semibold text-gray-800 text-sm whitespace-nowrap">
                            {guest.name}
                          </span>
                        </div>
                      </td>

                      {/* Phone */}
                      <td className="px-6 py-4">
                        <span className="font-lato text-gray-500 text-sm">{guest.phone}</span>
                      </td>

                      {/* Events + RSVP */}
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-2">
                          {guest.events.length === 0 ? (
                            <span className="text-gray-300 text-xs font-lato italic">No events</span>
                          ) : (
                            guest.events.map((ev, j) => {
                              const s = ev.rsvp_status ?? 'pending';
                              return (
                                <div
                                  key={j}
                                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-lato whitespace-nowrap"
                                  style={{
                                    borderColor:
                                      s === 'confirmed' ? '#86EFAC' : s === 'declined' ? '#D1D5DB' : '#FDE68A',
                                    backgroundColor:
                                      s === 'confirmed' ? '#F0FDF4' : s === 'declined' ? '#F9FAFB' : '#FFFBEB',
                                  }}
                                >
                                  {statusIcon[s as keyof typeof statusIcon] ?? statusIcon.pending}
                                  <span className="text-gray-600 font-semibold">{ev.name}</span>
                                  <span className="text-gray-400">
                                    · {statusLabel[s as keyof typeof statusLabel] ?? 'Pending'}
                                  </span>
                                </div>
                              );
                            })
                          )}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4">
                        <a
                          href={buildWhatsAppLink(guest)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-xs font-lato font-semibold whitespace-nowrap transition-all hover:opacity-90"
                          style={{
                            background: 'linear-gradient(135deg, #22C55E, #16A34A)',
                            boxShadow: '0 2px 8px rgba(34,197,94,0.3)',
                          }}
                        >
                          <MessageCircle size={13} />
                          Send WhatsApp
                        </a>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 font-lato tracking-widest uppercase pt-2">
          ✦ Jade &amp; David Admin · July 4, 2026 ✦
        </p>
      </div>
    </main>
  );
}
