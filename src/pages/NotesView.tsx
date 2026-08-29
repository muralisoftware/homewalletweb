import React, { useState } from 'react';
import {
  FileText,
  Plus,
  Trash2,
  Pin,
  PinOff,
  Search,
  Tag,
  Sparkles,
  Calendar
} from 'lucide-react';
import { useFinance } from '../FinanceContext';
import type { QuickNote } from '../types';

export const NotesView: React.FC = () => {
  const { notes, addNote, togglePinNote, deleteNote } = useFinance();
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [color, setColor] = useState<QuickNote['color']>('amber');
  const [tagsInput, setTagsInput] = useState('');

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    n.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (n.tags && n.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase())))
  );

  const pinnedNotes = filteredNotes.filter(n => n.is_pinned);
  const otherNotes = filteredNotes.filter(n => !n.is_pinned);

  const getColorClasses = (c: QuickNote['color']) => {
    switch (c) {
      case 'amber': return 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900/60 text-amber-900 dark:text-amber-100';
      case 'emerald': return 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900/60 text-emerald-900 dark:text-emerald-100';
      case 'sky': return 'bg-sky-50 dark:bg-sky-950/30 border-sky-200 dark:border-sky-900/60 text-sky-900 dark:text-sky-100';
      case 'rose': return 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900/60 text-rose-900 dark:text-rose-100';
      case 'violet': return 'bg-violet-50 dark:bg-violet-950/30 border-violet-200 dark:border-violet-900/60 text-violet-900 dark:text-violet-100';
      default: return 'bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100';
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    const tags = tagsInput
      ? tagsInput.split(',').map(t => t.trim()).filter(Boolean)
      : [];

    addNote({
      title,
      content,
      color,
      is_pinned: false,
      tags,
    });

    setTitle('');
    setContent('');
    setTagsInput('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-md bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
              <FileText size={18} />
            </span>
            <h1 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
              Family Quick Notes & Memorandums
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Store renovation checklists, emergency electrician contacts, and family planning memos with color tags.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search notes & tags..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 shadow-md shadow-amber-600/20 active:scale-95 transition-all"
          >
            <Plus size={16} />
            <span>Create Note</span>
          </button>
        </div>
      </div>

      {/* Pinned Notes */}
      {pinnedNotes.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Pin size={13} className="text-amber-500" />
            <span>Pinned Memorandums ({pinnedNotes.length})</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pinnedNotes.map(note => (
              <div
                key={note.id}
                className={`p-5 rounded-2xl border shadow-sm flex flex-col justify-between ${getColorClasses(note.color)}`}
              >
                <div>
                  <div className="flex items-start justify-between">
                    <h3 className="font-bold text-base">
                      {note.title}
                    </h3>

                    <button
                      onClick={() => togglePinNote(note.id)}
                      className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10"
                      title="Unpin Note"
                    >
                      <PinOff size={15} className="opacity-70" />
                    </button>
                  </div>

                  <p className="mt-2 text-xs whitespace-pre-line opacity-90 leading-relaxed">
                    {note.content}
                  </p>

                  {note.tags && note.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-black/10 dark:border-white/10">
                      {note.tags.map(t => (
                        <span key={t} className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/10">
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-[11px] opacity-70">
                  <span>Updated: {note.updated_at}</span>
                  <button
                    onClick={() => deleteNote(note.id)}
                    className="hover:text-rose-500"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Other Notes */}
      <div className="space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          All Notes ({otherNotes.length})
        </h2>

        {otherNotes.length === 0 && pinnedNotes.length === 0 ? (
          <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 text-slate-400 text-sm">
            No notes created yet. Click "Create Note" to write down important family info!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherNotes.map(note => (
              <div
                key={note.id}
                className={`p-5 rounded-2xl border shadow-sm flex flex-col justify-between ${getColorClasses(note.color)}`}
              >
                <div>
                  <div className="flex items-start justify-between">
                    <h3 className="font-bold text-base">
                      {note.title}
                    </h3>

                    <button
                      onClick={() => togglePinNote(note.id)}
                      className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10"
                      title="Pin Note to Top"
                    >
                      <Pin size={15} className="opacity-50" />
                    </button>
                  </div>

                  <p className="mt-2 text-xs whitespace-pre-line opacity-90 leading-relaxed">
                    {note.content}
                  </p>

                  {note.tags && note.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-black/10 dark:border-white/10">
                      {note.tags.map(t => (
                        <span key={t} className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/10">
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-[11px] opacity-70">
                  <span>Updated: {note.updated_at}</span>
                  <button
                    onClick={() => deleteNote(note.id)}
                    className="hover:text-rose-500"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Inscribe New Quick Note
              </h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <form onSubmit={handleAddSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Note Title
                </label>
                <input
                  type="text"
                  placeholder="e.g., Society Maintenance Office Details"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Content & Details
                </label>
                <textarea
                  rows={4}
                  placeholder="Write your notes, phone numbers, codes, or instructions..."
                  value={content}
                  onChange={e => setContent(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Color Accent
                  </label>
                  <select
                    value={color}
                    onChange={e => setColor(e.target.value as any)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    <option value="amber">Warm Amber</option>
                    <option value="emerald">Forest Emerald</option>
                    <option value="sky">Ocean Sky</option>
                    <option value="rose">Soft Rose</option>
                    <option value="violet">Royal Violet</option>
                    <option value="slate">Cool Slate</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    placeholder="Contacts, Emergency"
                    value={tagsInput}
                    onChange={e => setTagsInput(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 shadow-md shadow-amber-600/20"
                >
                  Save Note
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
