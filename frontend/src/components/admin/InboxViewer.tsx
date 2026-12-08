/**
 * Admin Inbox Messages Viewer Module
 * Manages visitor inquiries from Layer 4 with read/unread statuses and delete actions.
 */

import React, { useState } from 'react';
import {
  Mail,
  MailOpen,
  Trash2,
  CheckCircle,
  Clock,
  Send,
  X,
  Search,
  AlertTriangle,
  Loader2,
} from 'lucide-react';
import {
  InboxMessage,
  markInboxRead,
  deleteInboxMessage,
} from '../../services/api';

interface InboxViewerProps {
  inbox: InboxMessage[];
  refreshData: () => Promise<void>;
  showToast: (msg: string, type?: 'success' | 'error') => void;
}

export const InboxViewer: React.FC<InboxViewerProps> = ({
  inbox,
  refreshData,
  showToast,
}) => {
  const [filterMode, setFilterMode] = useState<'all' | 'unread' | 'read'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMessage, setSelectedMessage] = useState<InboxMessage | null>(null);
  const [deleteModalMsg, setDeleteModalMsg] = useState<InboxMessage | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mark message as read
  const handleMarkAsRead = async (id: number) => {
    setIsSubmitting(true);
    try {
      await markInboxRead(id);
      showToast('Pesan ditandai sebagai sudah dibaca.');
      if (selectedMessage && selectedMessage.id === id) {
        setSelectedMessage({ ...selectedMessage, is_read: true });
      }
      await refreshData();
    } catch (err: any) {
      if (import.meta.env.DEV) {
        console.error('[InboxViewer] Mark read error:', err);
      }
      showToast('Gagal menandai pesan.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete message
  const handleDelete = async () => {
    if (!deleteModalMsg) return;
    setIsSubmitting(true);
    try {
      await deleteInboxMessage(deleteModalMsg.id);
      showToast('Pesan berhasil dihapus.');
      if (selectedMessage && selectedMessage.id === deleteModalMsg.id) {
        setSelectedMessage(null);
      }
      setDeleteModalMsg(null);
      await refreshData();
    } catch (err: any) {
      if (import.meta.env.DEV) {
        console.error('[InboxViewer] Delete error:', err);
      }
      showToast('Gagal menghapus pesan.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Open detail modal and mark as read automatically if unread
  const handleOpenDetail = (msg: InboxMessage) => {
    setSelectedMessage(msg);
    if (!msg.is_read) {
      handleMarkAsRead(msg.id);
    }
  };

  // Filter messages
  const filteredMessages = inbox.filter((m) => {
    if (filterMode === 'unread' && m.is_read) return false;
    if (filterMode === 'read' && !m.is_read) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const nameMatch = m.sender_name.toLowerCase().includes(q);
      const emailMatch = m.sender_email.toLowerCase().includes(q);
      const subjectMatch = (m.subject || '').toLowerCase().includes(q);
      const contentMatch = m.message.toLowerCase().includes(q);
      return nameMatch || emailMatch || subjectMatch || contentMatch;
    }
    return true;
  });

  const unreadCount = inbox.filter((m) => !m.is_read).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-anton text-2xl uppercase tracking-wider text-white">
            INBOX MESSAGES VIEWER
          </h2>
          <p className="font-mono text-xs text-white/50 tracking-wide uppercase">
            Pesan Masuk dari Pengunjung Portofolio (Layer 4 CTA)
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative">
            <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari pengirim atau isi pesan..."
              className="bg-[#121212] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#E50914] w-48 sm:w-56"
            />
          </div>

          <div className="flex items-center p-1 rounded-xl bg-[#161618] border border-white/10">
            <button
              onClick={() => setFilterMode('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-colors ${
                filterMode === 'all' ? 'bg-[#E50914] text-white' : 'text-white/60 hover:text-white'
              }`}
            >
              Semua ({inbox.length})
            </button>
            <button
              onClick={() => setFilterMode('unread')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-colors ${
                filterMode === 'unread'
                  ? 'bg-[#E50914] text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Belum Dibaca ({unreadCount})
            </button>
            <button
              onClick={() => setFilterMode('read')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-colors ${
                filterMode === 'read' ? 'bg-[#E50914] text-white' : 'text-white/60 hover:text-white'
              }`}
            >
              Dibaca ({inbox.length - unreadCount})
            </button>
          </div>
        </div>
      </div>

      {/* Messages List / Table */}
      <div className="bg-[#121212] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        <div className="divide-y divide-white/5">
          {filteredMessages.length === 0 ? (
            <div className="py-16 text-center text-white/40 font-mono text-xs">
              {searchQuery
                ? 'Tidak ada pesan yang cocok dengan kata kunci pencarian.'
                : 'Tidak ada pesan dalam kategori ini.'}
            </div>
          ) : (
            filteredMessages.map((msg) => (
              <div
                key={msg.id}
                onClick={() => handleOpenDetail(msg)}
                className={`p-5 transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 group ${
                  !msg.is_read
                    ? 'bg-[#E50914]/[0.03] hover:bg-[#E50914]/[0.07] border-l-4 border-l-[#E50914]'
                    : 'hover:bg-white/[0.02]'
                }`}
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div
                    className={`p-2.5 rounded-xl border shrink-0 mt-0.5 ${
                      !msg.is_read
                        ? 'bg-[#E50914]/20 border-[#E50914]/30 text-[#E50914]'
                        : 'bg-white/[0.03] border-white/10 text-white/40'
                    }`}
                  >
                    {!msg.is_read ? (
                      <Mail className="w-5 h-5 animate-pulse" />
                    ) : (
                      <MailOpen className="w-5 h-5" />
                    )}
                  </div>

                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h4
                        className={`text-sm font-semibold truncate ${
                          !msg.is_read ? 'text-white' : 'text-white/80'
                        }`}
                      >
                        {msg.sender_name}
                      </h4>
                      <span className="text-xs font-mono text-white/50">{msg.sender_email}</span>
                      {!msg.is_read && (
                        <span className="px-2 py-0.5 rounded-full bg-[#E50914]/20 border border-[#E50914]/40 text-[#E50914] font-mono text-[10px] uppercase font-bold tracking-wider">
                          BARU
                        </span>
                      )}
                    </div>

                    <p
                      className={`text-xs truncate font-mono ${
                        !msg.is_read ? 'text-white/90 font-medium' : 'text-white/60'
                      }`}
                    >
                      {msg.subject ? `[${msg.subject}] ` : ''}
                      {msg.message}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0 self-end md:self-center">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-white/40">
                    <Clock className="w-3.5 h-3.5" />
                    <span>
                      {new Date(msg.created_at).toLocaleString('id-ID', {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    {!msg.is_read && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMarkAsRead(msg.id);
                        }}
                        className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-white/70 hover:text-white transition-colors"
                        title="Tandai Sudah Dibaca"
                      >
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                      </button>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteModalMsg(msg);
                      }}
                      className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-colors"
                      title="Hapus Pesan"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Message Detail Modal */}
      {selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-[#121212] border border-white/10 rounded-2xl w-full max-w-2xl p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={() => setSelectedMessage(null)}
              className="absolute top-5 right-5 p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/[0.05] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="mb-6 pb-6 border-b border-white/10 space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded bg-[#E50914]/20 border border-[#E50914]/30 text-[#E50914] text-[10px] font-mono uppercase font-bold tracking-wider">
                  DETAIL PESAN INBOX
                </span>
                <span className="text-xs font-mono text-white/40">
                  {new Date(selectedMessage.created_at).toLocaleString('id-ID')}
                </span>
              </div>

              <h3 className="font-anton text-2xl uppercase tracking-wider text-white">
                {selectedMessage.subject || '(Tanpa Subjek)'}
              </h3>

              <div className="flex items-center gap-4 text-xs font-mono text-white/70 flex-wrap">
                <div>
                  <span className="text-white/40">Pengirim:</span>{' '}
                  <span className="text-white font-semibold">{selectedMessage.sender_name}</span>
                </div>
                <div>
                  <span className="text-white/40">Email:</span>{' '}
                  <a
                    href={`mailto:${selectedMessage.sender_email}`}
                    className="text-[#E50914] hover:underline"
                  >
                    {selectedMessage.sender_email}
                  </a>
                </div>
              </div>
            </div>

            {/* Message Body */}
            <div className="bg-[#18181A] border border-white/10 rounded-xl p-5 mb-6">
              <p className="text-sm text-white/90 leading-relaxed whitespace-pre-wrap font-sans">
                {selectedMessage.message}
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteModalMsg(selectedMessage)}
                className="px-4 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 font-mono text-xs uppercase tracking-wider flex items-center gap-2 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Hapus Pesan</span>
              </button>

              <div className="flex items-center gap-3">
                <a
                  href={`mailto:${selectedMessage.sender_email}?subject=Re: ${encodeURIComponent(
                    selectedMessage.subject || 'Portfolio Inquiry'
                  )}`}
                  className="px-5 py-2.5 rounded-xl bg-[#E50914] hover:bg-[#C4121A] text-white font-mono text-xs font-semibold uppercase tracking-wider flex items-center gap-2 shadow-[0_4px_15px_rgba(229,9,20,0.35)] transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Balas via Email</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModalMsg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#121212] border border-white/10 rounded-2xl w-full max-w-md p-6 sm:p-8 shadow-2xl text-center">
            <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <h3 className="font-anton text-2xl uppercase tracking-wider text-white">HAPUS PESAN?</h3>
            <p className="text-sm text-white/60 mt-2">
              Hapus pesan dari pengirim{' '}
              <span className="text-white font-semibold">"{deleteModalMsg.sender_name}"</span>?
            </p>
            <div className="flex items-center justify-center gap-3 mt-6">
              <button
                type="button"
                onClick={() => setDeleteModalMsg(null)}
                className="px-5 py-2.5 rounded-xl border border-white/10 text-white/70 hover:text-white font-mono text-xs uppercase"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={isSubmitting}
                className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-mono text-xs font-semibold uppercase flex items-center gap-2"
              >
                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Ya, Hapus</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InboxViewer;
