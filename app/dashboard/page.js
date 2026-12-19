
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const router = useRouter();
  const { user, logout, loading: authLoading } = useAuth();

  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchNotes() {
      try {
        const response = await fetch("/api/notes");

        if (!response.ok) {
          throw new Error("Unable to fetch uploaded notes.");
        }

        const result = await response.json();

        setNotes(Array.isArray(result.notes) ? result.notes : []);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    }

    fetchNotes();
  }, []);

  function handleLogout() {
    logout();
    router.push("/");
  }

  const sortedNotes = [...notes].sort(
    (a, b) =>
      new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
  );

  const recentNotes = sortedNotes.slice(0, 3);

  const totalNotes = notes.length;

  const totalSubjects = new Set(
    notes.map((note) => note.subject).filter(Boolean)
  ).size;

  const recentUploads = notes.filter((note) => {
    if (!note.createdAt) return false;

    const uploadDate = new Date(note.createdAt);
    const sevenDaysAgo = new Date();

    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    return uploadDate >= sevenDaysAgo;
  }).length;

  return (
    <main className="min-h-screen bg-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm px-8 py-5 flex flex-wrap justify-between items-center gap-4">
        <h1 className="text-2xl font-bold text-green-800">
          📚 NoteNest
        </h1>

        <nav className="flex flex-wrap gap-6 text-gray-600 font-medium items-center">
          <Link href="/dashboard" className="text-green-700">
            Dashboard
          </Link>

          <Link href="/notes" className="hover:text-green-700">
            Notes Library
          </Link>

          <Link href="/upload" className="hover:text-green-700">
            Upload Notes
          </Link>

          <Link href="/ai-assistant" className="hover:text-green-700">
            AI Assistant
          </Link>

          <button
            onClick={handleLogout}
            className="text-red-600 hover:text-red-700"
          >
            Logout
          </button>
        </nav>
      </header>

      <div className="max-w-6xl mx-auto p-8">
        {/* Welcome Section */}
        <section className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            Welcome, {user?.name || "Student"}! 👋
          </h2>

          <p className="text-gray-600 mt-2">
            Your learning space to discover and share knowledge.
          </p>

          {user?.email && (
            <p className="text-sm text-gray-500 mt-1">
              {user.email}
            </p>
          )}
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-600">
            <p className="text-gray-500">Total Notes</p>

            <h3 className="text-3xl font-bold text-green-800 mt-2">
              {loading ? "..." : totalNotes}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              Available study materials
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
            <p className="text-gray-500">Subjects</p>

            <h3 className="text-3xl font-bold text-blue-700 mt-2">
              {loading ? "..." : totalSubjects}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              Different subjects
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-orange-500">
            <p className="text-gray-500">Recent Uploads</p>

            <h3 className="text-3xl font-bold text-orange-600 mt-2">
              {loading ? "..." : recentUploads}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              Uploaded in the last 7 days
            </p>
          </div>
        </section>

        {/* Quick Navigation */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Quick Access
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Link
              href="/notes"
              className="bg-green-700 text-white p-6 rounded-xl hover:bg-green-800 transition"
            >
              <h3 className="text-xl font-semibold">
                📖 Explore Notes
              </h3>

              <p className="mt-2 text-green-100">
                Browse and find study materials.
              </p>
            </Link>

            <Link
              href="/upload"
              className="bg-white border border-green-200 p-6 rounded-xl hover:shadow-md transition"
            >
              <h3 className="text-xl font-semibold text-green-800">
                ⬆️ Upload Notes
              </h3>

              <p className="mt-2 text-gray-600">
                Share your notes with other students.
              </p>
            </Link>
          </div>
        </section>

        {/* Recent Notes */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">
              Recently Uploaded Notes
            </h2>

            <Link
              href="/notes"
              className="text-green-700 font-medium hover:underline"
            >
              View All →
            </Link>
          </div>

          {loading ? (
            <p className="text-center text-gray-600 py-10">
              Loading notes...
            </p>
          ) : error ? (
            <div className="bg-red-100 text-red-700 p-4 rounded-xl">
              {error}
            </div>
          ) : recentNotes.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-10 text-center">
              <div className="text-4xl mb-3">📄</div>

              <h3 className="text-xl font-semibold text-gray-800">
                No notes uploaded yet
              </h3>

              <p className="text-gray-500 mt-2 mb-5">
                Upload your first study material to see it here.
              </p>

              <Link
                href="/upload"
                className="inline-block bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800"
              >
                Upload Notes
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {recentNotes.map((note) => {
                const fileType = note.fileName
                  ? note.fileName.split(".").pop().toUpperCase()
                  : "NOTE";

                return (
                  <div
                    key={note._id}
                    className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition"
                  >
                    <div className="text-3xl mb-3">📄</div>

                    <h3 className="font-semibold text-gray-800">
                      {note.title}
                    </h3>

                    <p className="text-sm text-gray-500 mt-2">
                      {note.subject}
                    </p>

                    <div className="flex justify-between mt-4 text-xs text-gray-500">
                      <span>{note.semester}</span>

                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded">
                        {fileType}
                      </span>
                    </div>

                    {note.fileUrl ? (
                      <div className="flex gap-4 mt-5 pt-4 border-t border-gray-100">
                        <a
                          href={note.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-medium text-green-700 hover:text-green-900"
                        >
                          View
                        </a>

                        <a
                          href={note.fileUrl}
                          download={note.fileName}
                          className="text-sm font-medium text-green-700 hover:text-green-900"
                        >
                          Download
                        </a>
                      </div>
                    ) : (
                      <p className="text-xs text-gray-400 mt-5">
                        File not available
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
