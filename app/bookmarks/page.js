
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function BookmarksPage() {
  const [notes, setNotes] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadBookmarks() {
      try {
        const savedBookmarks = JSON.parse(
          localStorage.getItem("notenest-bookmarks") || "[]"
        );

        const validBookmarks = Array.isArray(savedBookmarks)
          ? savedBookmarks
          : [];

        setBookmarks(validBookmarks);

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

    loadBookmarks();
  }, []);

  function removeBookmark(id) {
    const updated = bookmarks.filter((item) => item !== id);

    setBookmarks(updated);

    localStorage.setItem(
      "notenest-bookmarks",
      JSON.stringify(updated)
    );
  }

  const bookmarkedNotes = notes.filter((note) =>
    bookmarks.includes(note._id)
  );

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

            <Link href="/notes" className="hover:text-green-700">
              Notes Library
            </Link>

            <Link href="/bookmarks" className="text-green-700">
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
            My Bookmarks
          </h2>

          <p className="text-gray-600 mt-2">
            Your saved study materials, all in one place.
          </p>
        </div>

        {loading ? (
          <p className="text-gray-600">Loading bookmarks...</p>
        ) : error ? (
          <p className="bg-red-100 text-red-700 p-4 rounded-lg">
            {error}
          </p>
        ) : bookmarkedNotes.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-10 text-center">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              No bookmarks yet
            </h3>

            <p className="text-gray-500 mb-6">
              Visit the Notes Library and bookmark notes you want to
              access later.
            </p>

            <Link
              href="/notes"
              className="inline-block bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800"
            >
              Explore Notes
            </Link>
          </div>
        ) : (
          <>
            <p className="text-gray-600 mb-5">
              {bookmarkedNotes.length} saved note(s)
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bookmarkedNotes.map((note) => (
                <div
                  key={note._id}
                  className="bg-white rounded-xl shadow-sm border border-green-100 p-6"
                >
                  <div className="flex justify-between items-start gap-3 mb-4">
                    <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                      {note.fileName
                        ? note.fileName.split(".").pop().toUpperCase()
                        : "NOTE"}
                    </span>

                    <button
                      onClick={() => removeBookmark(note._id)}
                      className="text-red-600 text-sm font-medium hover:text-red-800"
                    >
                      Remove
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

                  <Link
                    href="/notes"
                    className="inline-block mt-5 text-green-700 font-semibold text-sm hover:underline"
                  >
                    View Notes Library
                  </Link>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
