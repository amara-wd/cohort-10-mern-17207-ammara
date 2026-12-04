
import api from "./api";
import type { Note, NoteData } from "../types/note";

const noteService = {
  getNotes: async (): Promise<Note[]> => {
    const response = await api.get<Note[]>("/notes");
    return response.data;
  },

  getNoteById: async (id: string): Promise<Note> => {
    const response = await api.get<Note>(`/notes/${id}`);
    return response.data;
  },

  createNote: async (data: NoteData): Promise<Note> => {
    const response = await api.post<Note>("/notes", data);
    return response.data;
  },

  updateNote: async (id: string, data: NoteData): Promise<Note> => {
    const response = await api.put<Note>(`/notes/${id}`, data);
    return response.data;
  },

  deleteNote: async (id: string): Promise<void> => {
    await api.delete(`/notes/${id}`);
  },
};

export default noteService;
