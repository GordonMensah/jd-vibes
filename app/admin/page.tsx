'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, CheckCircle2, XCircle, Clock, Lock, LogOut, RefreshCw } from 'lucide-react';

interface GuestRequest {
  id: string;
  name: string;
  phone_number: string;
  status: string;
  invited_to_engagement: boolean;
  invited_to_ceremony: boolean;
  invited_to_reception: boolean;
  unique_token: string;
  created_at: string;
}

const EVENTS = [
  { key: 'invited_to_engagement', label: 'Traditional Engagement' },
  { key: 'invited_to_ceremony', label: 'White Wedding' },
  { key: 'invited_to_reception', label: 'Engagement Reception' },
] as const;

const STATUS_STYLE: Record<string, { bg: string; text: string; label: string }> = {
  pending:  { bg: 'rgba(212,175,55,0.15)',  text: '#d4af37', label: 'Pending'  },
  accepted: { bg: 'rgba(34,197,94,0.15)',   text: '#22c55e', label: 'Accepted' },
  rejected: { bg: 'rgba(239,68,68,0.15)',   text: '#ef4444', label: 'Rejected' },
};

function Avatar({ name }: { name: string }) {
  const initials = name.split(' ').slice(0, 2).map((n) => n[0]).join('').toUpperCase();
  return (
    <div
      className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
      style={{ background: 'linear-gradient(135deg, #7b1d35, #d4af37)', color: '#f5f0e8', fontFamily: 'var(--font-lato)' }}
    >
      {initials}
    </div>
  );
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [pwError, setPwError] = useState('');

  const [guests, setGuests] = useState<GuestRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'pending' | 'accepted' | 'all'>('pending');

  // For accept modal
  const [acceptTarget, setAcceptTarget] = useState<GuestRequest | null>(null);
  const [eventSelection, setEventSelection] = useState({ invited_to_engagement: false, invited_to_ceremony: false, invited_to_reception: false });
  const [actionLoading, setActionLoading] = useState('');

  useEffect(() => {
    if (localStorage.getItem('admin_authed') === 'true') setAuthed(true);
  }, []);

  const fetchGuests = () => {
    setLoading(true);
    fetch('/api/admin/requests', {
      headers: { 'x-admin-token': process.env.NEXT_PUBLIC_ADMIN_SECRET_TOKEN ?? 'jd-admin-token-2026' },
    })
      .then((r) => r.json())
      .then((data) => setGuests(Array.isArray(data) ? data : []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (authed) fetchGuests();
  }, [authed]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const pw = process.env.NEXT_PUBLIC_ADMIN_PASSWORD ?? 'admin123';
    if (passwordInput === pw) {
      localStorage.setItem('admin_authed', 'true');
      setAuthed(true);
      setPwError('');
    } else {
      setPwError('Incorrect password. Please try again.');
    }
  };

  const handleReject = async (id: string) => {
    setActionLoading(id + '_reject');
    await fetch('/api/admin/requests', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-token': process.env.NEXT_PUBLIC_ADMIN_SECRET_TOKEN ?? 'jd-admin-token-2026',
      },
      body: JSON.stringify({ id, action: 'reject' }),
    });
    setActionLoading('');
    fetchGuests();
  };

  const handleAccept = async () => {
    if (!acceptTarget) return;
    setActionLoading(acceptTarget.id + '_accept');
    await fetch('/api/admin/requests', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-token': process.env.NEXT_PUBLIC_ADMIN_SECRET_TOKEN ?? 'jd-admin-token-2026',
      },
      body: JSON.stringify({ id: acceptTarget.id, action: 'accept', ...eventSelection }),
    });
    setActionLoading('');
    setAcceptTarget(null);
    setEventSelection({ invited_to_engagement: false, invited_to_ceremony: false, invited_to_reception: false });
    fetchGuests();
  };

  const filtered = guests.filter((g) =>
    activeTab === 'all' ? true : g.status === activeTab
  );

  const counts = {
    pending:  guests.filter((g) => g.status === 'pending').length,
    accepted: guests.filter((g) => g.status === 'accepted').length,
    rejected: guests.filter((g) => g.status === 'rejected').length,
  };

  /* ── Login screen ── */
  if (!authed) {
    return (
      <main
        className="min-h-screen flex items-center justify-center px-4"
        style={{ background: 'linear-gradient(160deg, #5c1327 0%, #4a0e1a 65%, #2d0a11 100%)' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm rounded-2xl overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(212,175,55,0.25)', backdropFilter: 'blur(12px)' }}
        >
          <div className="h-1" style={{ background: 'linear-gradient(90deg, #7b1d35, #d4af37)' }} />
          <div className="px-8 py-10">
            <div className="flex justify-center mb-6">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)' }}>
                <Lock size={22} color="#d4af37" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-center mb-1" style={{ fontFamily: 'var(--font-playfair)', color: '#f5f0e8' }}>
              Admin Access
            </h1>
            <p className="text-xs text-center mb-8" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)', letterSpacing: '0.05em' }}>
              Joseph &amp; Danielle · Wedding Dashboard
            </p>
            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none placeholder:opacity-40"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(212,175,55,0.3)', color: '#f5f0e8', fontFamily: 'var(--font-lato)' }}
              />
              {pwError && <p className="text-xs text-red-400 font-lato">{pwError}</p>}
              <button
                type="submit"
                className="w-full py-3 rounded-xl text-sm font-semibold tracking-widest uppercase transition-all hover:brightness-110"
                style={{ background: 'linear-gradient(135deg, #d4af37, #b8922a)', color: '#2d0a11', fontFamily: 'var(--font-lato)' }}
              >
                Sign In
              </button>
            </form>
          </div>
        </motion.div>
      </main>
    );
  }

  /* ── Dashboard ── */
  return (
    <main className="min-h-screen pb-16" style={{ background: 'linear-gradient(160deg, #5c1327 0%, #4a0e1a 65%, #2d0a11 100%)' }}>

      {/* Accept modal */}
      <AnimatePresence>
        {acceptTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-sm rounded-2xl p-8"
              style={{ background: '#2d0a11', border: '1px solid rgba(212,175,55,0.3)' }}
            >
              <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'var(--font-playfair)', color: '#f5f0e8' }}>
                Accept {acceptTarget.name}
              </h3>
              <p className="text-sm mb-6" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}>
                Select which events to invite them to:
              </p>
              <div className="space-y-3 mb-8">
                {EVENTS.map(({ key, label }) => (
                  <label key={key} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={eventSelection[key]}
                      onChange={(e) => setEventSelection((prev) => ({ ...prev, [key]: e.target.checked }))}
                      className="w-4 h-4 accent-amber-500"
                    />
                    <span className="text-sm" style={{ color: '#e8d5b7', fontFamily: 'var(--font-lato)' }}>{label}</span>
                  </label>
                ))}
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setAcceptTarget(null)}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold transition-all"
                  style={{ border: '1px solid rgba(212,175,55,0.3)', color: '#c9a882', fontFamily: 'var(--font-lato)' }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleAccept}
                  disabled={!!actionLoading}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold transition-all hover:brightness-110 disabled:opacity-60"
                  style={{ background: 'linear-gradient(135deg, #d4af37, #b8922a)', color: '#2d0a11', fontFamily: 'var(--font-lato)' }}
                >
                  {actionLoading ? 'Saving…' : 'Confirm Accept'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div
        className="px-4 sm:px-8 py-5 sticky top-0 z-30"
        style={{ background: 'rgba(45,10,17,0.85)', borderBottom: '1px solid rgba(212,175,55,0.15)', backdropFilter: 'blur(12px)' }}
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <div>
            <h1 className="text-lg font-bold" style={{ fontFamily: 'var(--font-playfair)', color: '#f5f0e8' }}>
              Joseph &amp; Danielle
            </h1>
            <p className="text-xs" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)', letterSpacing: '0.05em' }}>
              Wedding Dashboard · Sept 19, 2026
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchGuests}
              className="p-2 rounded-xl transition-all hover:opacity-70"
              style={{ border: '1px solid rgba(212,175,55,0.2)', color: '#d4af37' }}
              title="Refresh"
            >
              <RefreshCw size={15} />
            </button>
            <button
              onClick={() => { localStorage.removeItem('admin_authed'); setAuthed(false); }}
              className="flex items-center gap-1.5 text-sm transition-opacity hover:opacity-70"
              style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}
            >
              <LogOut size={15} /> Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-8 pt-8 space-y-8">

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-3 gap-4">
          {[
            { label: 'Pending', value: counts.pending, icon: Clock, color: '#d4af37' },
            { label: 'Accepted', value: counts.accepted, icon: CheckCircle2, color: '#22c55e' },
            { label: 'Rejected', value: counts.rejected, icon: XCircle, color: '#ef4444' },
          ].map(({ label, value, icon: Icon, color }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i }}
              className="rounded-2xl p-5"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(212,175,55,0.12)' }}
            >
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs tracking-widest uppercase" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}>{label}</p>
                <Icon size={16} color={color} />
              </div>
              <p className="text-3xl font-bold" style={{ fontFamily: 'var(--font-playfair)', color }}>{value}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2">
          {(['pending', 'accepted', 'all'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-5 py-2 rounded-full text-xs font-semibold tracking-widest uppercase transition-all"
              style={{
                fontFamily: 'var(--font-lato)',
                background: activeTab === tab ? 'linear-gradient(135deg, #d4af37, #b8922a)' : 'rgba(255,255,255,0.06)',
                color: activeTab === tab ? '#2d0a11' : '#c9a882',
                border: activeTab === tab ? 'none' : '1px solid rgba(212,175,55,0.2)',
              }}
            >
              {tab === 'all' ? `All (${guests.length})` : `${tab === 'pending' ? 'Pending' : 'Accepted'} (${counts[tab]})`}
            </button>
          ))}
        </div>

        {/* Guest requests table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(212,175,55,0.15)' }}
        >
          <div className="px-6 py-5 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
            <h2 className="text-lg font-bold" style={{ fontFamily: 'var(--font-playfair)', color: '#f5f0e8' }}>
              Guest Requests
            </h2>
            <span className="text-xs px-3 py-1 rounded-full" style={{ background: 'rgba(212,175,55,0.1)', color: '#d4af37', fontFamily: 'var(--font-lato)' }}>
              {filtered.length} shown
            </span>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-16">
              <div className="flex gap-2">
                {[0,1,2].map((i) => (
                  <motion.div key={i} animate={{ scale: [1,1.5,1] }} transition={{ duration: 0.8, delay: i*0.15, repeat: Infinity }}
                    className="w-2.5 h-2.5 rounded-full" style={{ background: '#d4af37' }} />
                ))}
              </div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 text-sm" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}>
              No {activeTab === 'all' ? '' : activeTab} requests.
            </div>
          ) : (
            <div className="divide-y" style={{ borderColor: 'rgba(212,175,55,0.08)' }}>
              {filtered.map((guest, i) => {
                const s = STATUS_STYLE[guest.status] ?? STATUS_STYLE.pending;
                return (
                  <motion.div
                    key={guest.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * i }}
                    className="px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4"
                  >
                    {/* Guest info */}
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <Avatar name={guest.name} />
                      <div className="min-w-0">
                        <p className="font-semibold text-sm truncate" style={{ color: '#f5f0e8', fontFamily: 'var(--font-lato)' }}>{guest.name}</p>
                        <p className="text-xs truncate" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}>{guest.phone_number}</p>
                      </div>
                    </div>

                    {/* Events (accepted guests only) */}
                    {guest.status === 'accepted' && (
                      <div className="flex flex-wrap gap-1.5">
                        {EVENTS.filter(({ key }) => guest[key]).map(({ label }) => (
                          <span key={label} className="text-xs px-2.5 py-1 rounded-full" style={{ background: 'rgba(34,197,94,0.12)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.2)', fontFamily: 'var(--font-lato)' }}>
                            {label}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Status badge */}
                    <span className="text-xs font-semibold px-3 py-1.5 rounded-full flex-shrink-0" style={{ background: s.bg, color: s.text, fontFamily: 'var(--font-lato)' }}>
                      {s.label}
                    </span>

                    {/* Actions */}
                    {guest.status === 'pending' && (
                      <div className="flex gap-2 flex-shrink-0">
                        <button
                          onClick={() => { setAcceptTarget(guest); setEventSelection({ invited_to_engagement: false, invited_to_ceremony: false, invited_to_reception: false }); }}
                          disabled={!!actionLoading}
                          className="px-4 py-2 rounded-xl text-xs font-semibold tracking-wide uppercase transition-all hover:brightness-110 disabled:opacity-50"
                          style={{ background: 'linear-gradient(135deg, #d4af37, #b8922a)', color: '#2d0a11', fontFamily: 'var(--font-lato)' }}
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => handleReject(guest.id)}
                          disabled={!!actionLoading}
                          className="px-4 py-2 rounded-xl text-xs font-semibold tracking-wide uppercase transition-all hover:opacity-80 disabled:opacity-50"
                          style={{ border: '1px solid rgba(239,68,68,0.4)', color: '#ef4444', fontFamily: 'var(--font-lato)' }}
                        >
                          {actionLoading === guest.id + '_reject' ? '…' : 'Reject'}
                        </button>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>

        <p className="text-center text-xs tracking-widest uppercase pt-2" style={{ color: 'rgba(201,168,130,0.4)', fontFamily: 'var(--font-lato)' }}>
          ✦ Joseph &amp; Danielle · September 2026 ✦
        </p>
      </div>
    </main>
  );
}
