import React, { useState, useEffect } from 'react';
import { Save, Trash2, Plus, StickyNote } from 'lucide-react';

export default function NotesTool() {
  const [notes, setNotes] = useState<{id: string, text: string, date: string}[]>(() => {
    const saved = localStorage.getItem('smarttools-notes');
    return saved ? JSON.parse(saved) : [];
  });
  const [currentNote, setCurrentNote] = useState('');

  useEffect(() => {
    localStorage.setItem('smarttools-notes', JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (!currentNote.trim()) return;
    const newNote = {
      id: Date.now().toString(),
      text: currentNote,
      date: new Date().toLocaleString()
    };
    setNotes([newNote, ...notes]);
    setCurrentNote('');
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="bg-slate-50 dark:bg-neutral-900 p-4 rounded-2xl border border-slate-200 dark:border-amber-900/20">
        <textarea
          value={currentNote}
          onChange={(e) => setCurrentNote(e.target.value)}
          placeholder="Type your note here..."
          className="w-full h-32 bg-transparent outline-none resize-none font-medium dark:text-amber-100"
        />
        <div className="flex justify-end mt-2">
          <button 
            onClick={addNote}
            className="px-6 py-2 bg-amber-500 text-black rounded-xl font-bold flex items-center gap-2 hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/20"
          >
            <Plus size={18} />
            Save Note
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {notes.length > 0 ? notes.map((note) => (
          <div key={note.id} className="bg-white dark:bg-neutral-900 p-5 rounded-2xl border border-slate-100 dark:border-amber-900/10 shadow-sm group">
            <div className="flex justify-between items-start mb-2 border-b border-amber-900/5 pb-2">
              <span className="text-[10px] text-slate-400 dark:text-amber-500/40 font-bold uppercase tracking-widest">{note.date}</span>
              <button 
                onClick={() => deleteNote(note.id)}
                className="text-slate-300 hover:text-red-500 transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </div>
            <p className="text-slate-700 dark:text-amber-100/80 whitespace-pre-wrap">{note.text}</p>
          </div>
        )) : (
          <div className="text-center py-20 bg-slate-50 dark:bg-neutral-900/50 rounded-3xl border-2 border-dashed border-slate-200 dark:border-amber-900/10">
            <StickyNote size={48} className="mx-auto mb-4 text-slate-300 dark:text-amber-900/20" />
            <p className="text-slate-500 dark:text-amber-500/20 font-bold uppercase tracking-widest">No notes yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
