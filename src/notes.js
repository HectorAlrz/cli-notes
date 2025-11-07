import { insertDB, saveDB, getDB } from "./db.js";

export const newNote = async (note, tags) => {
  const newNote = {
    id: Date.now(),
    tags,
    content: note,
  };

  await insertDB(newNote);
  return newNote;
};

export const getAllNotes = async () => {
  const { notes } = await getDB();
  return notes;
};

export const findNotes = async (filter) => {
  const { notes } = await getDB();
  return notes.filter((note) => note.content.toLowerCase().includes(filter));
};

export const removeNote = async (id) => {
  const { notes } = await getDB();
  const match = notes.find((note) => note.id === id);
  if (match) {
    const filteredNotes = notes.filter((note) => note.id !== id);
    await saveDB({ notes: filteredNotes });
    return id;
  }

  return "not found";
};

export const removeAllNotes = async () => {
  await saveDB({ notes: [] });
  return "all notes removed";
};
