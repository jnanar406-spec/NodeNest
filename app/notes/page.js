
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

const emptyForm = {
  title: "",
  subject: "",
  semester: "",
  section: "",
  description: "",
};

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("All");
  const [semester, setSemester] = useState("All");
  const [section, setSection] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const savedBookmarks = JSON.parse(
          localStorage.getItem("notenest-bookmarks") || "[]"
        );

        setBookmarks(
          Array.isArray(savedBookmarks) ? savedBookmarks : []
        );

        const response = await fetch("/api/notes");

        if (!response.ok) {
          throw new Error("Unable to fetch notes.");
        }

        const result = await response.json();
        setNotes(result.notes || []);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  function toggleBookmark(id) {
    setBookmarks((previous) => {
      const updated = previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id];

      localStorage.setItem(
        "notenest-bookmarks",
        JSON.stringify(updated)
      );

      return updated;
    });
  }

  function startEditing(note) {
    setEditingId(note._id);

    setEditForm({
      title: note.title,
      subject: note.subject,
      semester: note.semester,
      section: note.section,
      description: note.description || "",
    });

    setMessage("");
    setError("");
  }

  function cancelEditing() {
    setEditingId(null);
    setEditForm(emptyForm);
  }

  function handleEditChange(e) {
    const { name, value } = e.target;

    setEditForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function saveChanges(id) {
    if (
      !editForm.title.trim() ||
      !editForm.subject.trim() ||
      !editForm.semester ||
      !editForm.section
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch(`/api/notes/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(editForm),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to update note.");
      }

      setNotes((previous) =>
        previous.map((note) =>
          note._id === id ? result.note : note
        )
      );

      setEditingId(null);
      setEditForm(emptyForm);
      setMessage("Note updated successfully.");
    } catch (err) {
      setError(err.message || "Failed to update note.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteNote(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this note? This will also delete its uploaded file."
    );

    if (!confirmed) return;

    setDeletingId(id);
    setError("");
    setMessage("");

    try {
      const response = await fetch(`/api/notes/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to delete note.");
      }

      setNotes((previous) =>
        previous.filter((note) => note._id !== id)
      );

      setBookmarks((previous) => {
        const updated = previous.filter((item) => item !== id);

        localStorage.setItem(
          "notenest-bookmarks",
          JSON.stringify(updated)
        );

        return updated;
      });

      if (editingId === id) {
        cancelEditing();
      }

      setMessage("Note deleted successfully.");
    } catch (err) {
      setError(err.message || "Failed to delete note.");
    } finally {
      setDeletingId(null);
    }
  }

  const subjects = useMemo(
    () => [...new Set(notes.map((note) => note.subject))],
    [notes]
  );

  const semesters = useMemo(
    () => [...new Set(notes.map((note) => note.semester))],
    [notes]
  );

  const sections = useMemo(
    () => [...new Set(notes.map((note) => note.section))],
    [notes]
  );

  const filteredNotes = notes.filter((note) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      note.title.toLowerCase().includes(searchText) ||
      note.subject.toLowerCase().includes(searchText) ||
      (note.description || "").toLowerCase().includes(searchText);

    return (
      matchesSearch &&
      (subject === "All" || note.subject === subject) &&
      (semester === "All" || note.semester === semester) &&
      (section === "All" || note.section === section)
    );
  });

  return (
    <main className="min-h-screen bg-green-50">
      <header className="bg-white shadow-sm px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-4">
          <Link href="/dashboard">
            <h1 className="text-2xl font-bold text-green-700">
              NoteNest
            </h1>
          </Link>

          <nav className="flex flex-wrap gap-5 text-gray-600 font-medium">
            <Link href="/dashboard" className="hover:text-green-700">
              Dashboard
            </Link>
            <Link href="/notes" className="text-green-700">
              Notes Library
            </Link>
            <Link href="/bookmarks" className="hover:text-green-700">
              Bookmarks
            </Link>
            <Link href="/upload" className="hover:text-green-700">
              Upload Notes
            </Link>
            <Link href="/ai-assistant" className="hover:text-green-700">
              AI Assistant
            </Link>
          </nav>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            Notes Library
          </h2>
          <p className="text-gray-600 mt-2">
            Explore and access study materials shared by students.
          </p>
        </div>

        {message && (
          <p className="bg-green-100 text-green-800 p-3 rounded-lg mb-5">
            {message}
          </p>
        )}

        {error && (
          <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-5">
            {error}
          </p>
        )}

        <div className="bg-white rounded-xl shadow-sm p-5 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Search notes or subjects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-300 rounded-lg p-3 text-gray-800 outline-none focus:border-green-600"
            />

            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="border border-gray-300 rounded-lg p-3 text-gray-700 outline-none focus:border-green-600"
            >
              <option value="All">All Subjects</option>
              {subjects.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="border border-gray-300 rounded-lg p-3 text-gray-700 outline-none focus:border-green-600"
            >
              <option value="All">All Semesters</option>
              {semesters.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              value={section}
              onChange={(e) => setSection(e.target.value)}
              className="border border-gray-300 rounded-lg p-3 text-gray-700 outline-none focus:border-green-600"
            >
              <option value="All">All Sections</option>
              {sections.map((item) => (
                <option key={item} value={item}>
                  Section {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <p className="text-center text-gray-600 py-10">
            Loading notes...
          </p>
        ) : filteredNotes.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-10 text-center">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              No notes found
            </h3>
            <p className="text-gray-500 mb-5">
              Try changing your search or filters, or upload a new note.
            </p>
            <Link
              href="/upload"
              className="inline-block bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800"
            >
              Upload Notes
            </Link>
          </div>
        ) : (
          <>
            <p className="text-gray-600 mb-5">
              {filteredNotes.length} note(s) found
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNotes.map((note) => {
                const isBookmarked = bookmarks.includes(note._id);
                const isEditing = editingId === note._id;

                return (
                  <div
                    key={note._id}
                    className="bg-white rounded-xl shadow-sm border border-green-100 p-6"
                  >
                    {isEditing ? (
                      <div className="space-y-3">
                        <h3 className="text-lg font-semibold text-gray-800">
                          Edit Note
                        </h3>

                        <input
                          name="title"
                          value={editForm.title}
                          onChange={handleEditChange}
                          placeholder="Note title"
                          className="w-full border border-gray-300 rounded-lg p-3 text-gray-800"
                        />

                        <input
                          name="subject"
                          value={editForm.subject}
                          onChange={handleEditChange}
                          placeholder="Subject"
                          className="w-full border border-gray-300 rounded-lg p-3 text-gray-800"
                        />

                        <input
                          name="semester"
                          value={editForm.semester}
                          onChange={handleEditChange}
                          placeholder="Semester"
                          className="w-full border border-gray-300 rounded-lg p-3 text-gray-800"
                        />

                        <input
                          name="section"
                          value={editForm.section}
                          onChange={handleEditChange}
                          placeholder="Section"
                          className="w-full border border-gray-300 rounded-lg p-3 text-gray-800"
                        />

                        <textarea
                          name="description"
                          value={editForm.description}
                          onChange={handleEditChange}
                          placeholder="Description"
                          rows={3}
                          className="w-full border border-gray-300 rounded-lg p-3 text-gray-800"
                        />

                        <div className="flex flex-wrap gap-3">
                          <button
                            onClick={() => saveChanges(note._id)}
                            disabled={saving}
                            className="bg-green-700 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-800 disabled:opacity-50"
                          >
                            {saving ? "Saving..." : "Save Changes"}
                          </button>

                          <button
                            onClick={cancelEditing}
                            disabled={saving}
                            className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex justify-between items-start gap-3 mb-4">
                          <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                            {note.fileName
                              ? note.fileName.split(".").pop().toUpperCase()
                              : "NOTE"}
                          </span>

                          <button
                            onClick={() => toggleBookmark(note._id)}
                            className={`text-sm font-medium ${
                              isBookmarked
                                ? "text-green-700"
                                : "text-gray-500 hover:text-green-700"
                            }`}
                          >
                            {isBookmarked ? "★ Bookmarked" : "☆ Bookmark"}
                          </button>
                        </div>

                        <h3 className="text-lg font-semibold text-gray-800 mb-3">
                          {note.title}
                        </h3>

                        <div className="space-y-2 text-sm text-gray-600">
                          <p>Subject: {note.subject}</p>
                          <p>{note.semester}</p>
                          <p>Section: {note.section}</p>
                          <p>Uploaded by: {note.uploadedBy}</p>
                          {note.fileName && (
                            <p className="break-all">
                              File: {note.fileName}
                            </p>
                          )}
                        </div>

                        {note.description && (
                          <p className="text-sm text-gray-500 mt-4">
                            {note.description}
                          </p>
                        )}

                        <div className="mt-5 flex flex-wrap gap-3">
                          {note.fileUrl ? (
                            <>
                              <a
                                href={note.fileUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-800"
                              >
                                View
                              </a>

                              <a
                                href={note.fileUrl}
                                download={note.fileName}
                                className="border border-green-700 text-green-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-50"
                              >
                                Download
                              </a>
                            </>
                          ) : (
                            <p className="text-sm text-gray-400">
                              File not available
                            </p>
                          )}
                        </div>

                        <div className="mt-5 pt-4 border-t border-gray-100 flex gap-3">
                          <button
                            onClick={() => startEditing(note)}
                            className="text-sm font-medium text-green-700 hover:text-green-900"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => deleteNote(note._id)}
                            disabled={deletingId === note._id}
                            className="text-sm font-medium text-red-600 hover:text-red-800 disabled:opacity-50"
                          >
                            {deletingId === note._id
                              ? "Deleting..."
                              : "Delete"}
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
