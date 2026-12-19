
"use client";

import { useState } from "react";
import Link from "next/link";

export default function NotesLibrary() {
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("All");
  const [semester, setSemester] = useState("All");
  const [section, setSection] = useState("All");
  const [bookmarks, setBookmarks] = useState([]);

  const notes = [
    {
      id: 1,
      title: "Data Structures - Unit 1",
      subject: "Data Structures",
      semester: "3",
      section: "A",
      type: "PDF",
      uploadedBy: "Student A",
    },
    {
      id: 2,
      title: "Operating Systems Notes",
      subject: "Operating Systems",
      semester: "3",
      section: "B",
      type: "PDF",
      uploadedBy: "Student B",
    },
    {
      id: 3,
      title: "Computer Organization",
      subject: "Computer Organization",
      semester: "3",
      section: "A",
      type: "PPT",
      uploadedBy: "Student C",
    },
    {
      id: 4,
      title: "Java Programming",
      subject: "Java",
      semester: "2",
      section: "C",
      type: "PDF",
      uploadedBy: "Student D",
    },
    {
      id: 5,
      title: "Database Management Systems",
      subject: "DBMS",
      semester: "3",
      section: "B",
      type: "DOC",
      uploadedBy: "Student E",
    },
    {
      id: 6,
      title: "Computer Networks",
      subject: "Computer Networks",
      semester: "4",
      section: "A",
      type: "PDF",
      uploadedBy: "Student F",
    },
  ];

  const filteredNotes = notes.filter((note) => {
    const matchesSearch =
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.subject.toLowerCase().includes(search.toLowerCase());

    const matchesSubject =
      subject === "All" || note.subject === subject;

    const matchesSemester =
      semester === "All" || note.semester === semester;

    const matchesSection =
      section === "All" || note.section === section;

    return (
      matchesSearch &&
      matchesSubject &&
      matchesSemester &&
      matchesSection
    );
  });

  function toggleBookmark(id) {
    setBookmarks((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  return (
    <main className="min-h-screen bg-green-50">

      {/* Header */}
      <header className="bg-white shadow-sm px-8 py-5 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-green-800">
          📚 NoteNest
        </h1>

        <nav className="flex gap-6 text-gray-600 font-medium">
          <Link href="/dashboard" className="hover:text-green-700">
            Dashboard
          </Link>
          <Link href="/notes" className="text-green-700">
            Notes Library
          </Link>
          <Link href="/upload" className="hover:text-green-700">
            Upload Notes
          </Link>
        </nav>
      </header>

      <div className="max-w-6xl mx-auto p-8">

        {/* Heading */}
        <h2 className="text-3xl font-bold text-gray-800">
          Notes Library 📚
        </h2>

        <p className="text-gray-600 mt-2 mb-7">
          Discover and explore notes shared by students across different sections.
        </p>

        {/* Search */}
        <input
          type="text"
          placeholder="Search notes or subjects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-4 rounded-xl border border-green-200 bg-white text-gray-800 mb-6 outline-none focus:ring-2 focus:ring-green-600"
        />

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">

          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="p-3 rounded-lg border bg-white text-gray-700"
          >
            <option value="All">All Subjects</option>
            <option value="Data Structures">Data Structures</option>
            <option value="Operating Systems">Operating Systems</option>
            <option value="Computer Organization">Computer Organization</option>
            <option value="Java">Java</option>
            <option value="DBMS">DBMS</option>
            <option value="Computer Networks">Computer Networks</option>
          </select>

          <select
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            className="p-3 rounded-lg border bg-white text-gray-700"
          >
            <option value="All">All Semesters</option>
            <option value="1">Semester 1</option>
            <option value="2">Semester 2</option>
            <option value="3">Semester 3</option>
            <option value="4">Semester 4</option>
            <option value="5">Semester 5</option>
            <option value="6">Semester 6</option>
          </select>

          <select
            value={section}
            onChange={(e) => setSection(e.target.value)}
            className="p-3 rounded-lg border bg-white text-gray-700"
          >
            <option value="All">All Sections</option>
            <option value="A">Section A</option>
            <option value="B">Section B</option>
            <option value="C">Section C</option>
          </select>

        </div>

        {/* Results */}
        <div className="flex justify-between items-center mb-5">
          <h3 className="text-xl font-semibold text-gray-800">
            Available Notes
          </h3>

          <span className="text-sm text-green-700 font-medium">
            {filteredNotes.length} notes found
          </span>
        </div>

        {/* Notes Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredNotes.map((note) => (
            <div
              key={note.id}
              className="bg-white rounded-xl shadow-sm p-6 border border-green-100 hover:shadow-md transition"
            >
              <div className="flex justify-between items-start">
                <span className="text-3xl">📄</span>

                <button
                  onClick={() => toggleBookmark(note.id)}
                  className="text-2xl"
                  aria-label="Toggle bookmark"
                >
                  {bookmarks.includes(note.id) ? "🔖" : "☆"}
                </button>
              </div>

              <h3 className="font-semibold text-lg text-gray-800 mt-4">
                {note.title}
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                {note.subject}
              </p>

              <div className="text-sm text-gray-500 mt-4 space-y-1">
                <p>Semester: {note.semester}</p>
                <p>Section: {note.section}</p>
                <p>Uploaded by: {note.uploadedBy}</p>
              </div>

              <div className="flex justify-between items-center mt-5">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-md text-xs font-medium">
                  {note.type}
                </span>

                <button
                  className="text-green-700 font-semibold text-sm hover:underline"
                  onClick={() => alert("Demo note: File viewing will be added later.")}
                >
                  View Note →
                </button>
              </div>
            </div>
          ))}

        </div>

        {filteredNotes.length === 0 && (
          <div className="text-center bg-white p-10 rounded-xl text-gray-500">
            No notes found. Try another search or filter.
          </div>
        )}

      </div>
    </main>
  );
}
