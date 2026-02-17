import { useState, useEffect } from 'react';
import { useInternetIdentity } from './useInternetIdentity';
import { useGetActivePlanEntitlements } from './useEntitlements';

interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const PLAN_LIMITS = {
  free: { maxNotes: 10, maxQuestionsPerDay: 5 },
  pro: { maxNotes: 100, maxQuestionsPerDay: 50 },
  hack: { maxNotes: 500, maxQuestionsPerDay: 200 },
  insano: { maxNotes: 999999, maxQuestionsPerDay: 999999 },
};

export function useLocalNotes() {
  const { identity } = useInternetIdentity();
  const { data: entitlements } = useGetActivePlanEntitlements();
  const [notes, setNotes] = useState<Note[]>([]);

  const principal = identity?.getPrincipal().toString();

  const getPlanLimits = () => {
    if (entitlements?.includes('priority_support')) return PLAN_LIMITS.insano;
    if (entitlements?.includes('extra_notes')) return PLAN_LIMITS.hack;
    if (entitlements?.includes('premium_cards')) return PLAN_LIMITS.pro;
    return PLAN_LIMITS.free;
  };

  const limits = getPlanLimits();

  useEffect(() => {
    if (!principal) {
      setNotes([]);
      return;
    }

    const storageKey = `study_notes_${principal}`;
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        const notesWithDates = parsed.map((note: any) => ({
          ...note,
          createdAt: new Date(note.createdAt),
          updatedAt: new Date(note.updatedAt),
        }));
        setNotes(notesWithDates);
      } catch (error) {
        console.error('Failed to parse notes:', error);
        setNotes([]);
      }
    }
  }, [principal]);

  const saveNotes = (newNotes: Note[]) => {
    if (!principal) return;
    const storageKey = `study_notes_${principal}`;
    localStorage.setItem(storageKey, JSON.stringify(newNotes));
    setNotes(newNotes);
  };

  const addNote = (noteData: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newNote: Note = {
      ...noteData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    saveNotes([...notes, newNote]);
  };

  const updateNote = (id: string, updates: Partial<Omit<Note, 'id' | 'createdAt' | 'updatedAt'>>) => {
    const updated = notes.map((note) =>
      note.id === id ? { ...note, ...updates, updatedAt: new Date() } : note
    );
    saveNotes(updated);
  };

  const deleteNote = (id: string) => {
    saveNotes(notes.filter((note) => note.id !== id));
  };

  return {
    notes,
    addNote,
    updateNote,
    deleteNote,
    limits,
  };
}
