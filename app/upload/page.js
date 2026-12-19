"use client";

import { useState } from "react";
import Link from "next/link";

export default function UploadNotes() {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [semester, setSemester] = useState("");
  const [section, setSection] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [uploadedNotes, setUploadedNotes] = useState([]);

  function handleUpload(e) {
    e.preventDefault();

    if (!file) {
      alert("Please select a file to upload.");
      return;
    }

    const newNote = {
      id: Date.now(),
      title,
      subject,
      semester,
      section,
      description,
      fileName: file.name,
    };

    setUploadedNotes((previous) => [newNote, ...previous]);

    alert("Your notes have been added successfully!");

    setTitle("");
    setSubject("");
    setSemester("");
    setSection("");
    setDescription("");
    setFile(null);

    e.target.reset();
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
          <Link href="/notes" className="hover:text-green-700">
            Notes Library
          </Link>
          <Link href="/upload" className="text-green-700">
            Upload Notes
          </Link>
        </nav>
      </header>

      <div className="max-w-4xl mx-auto p-8">

        {/* Heading */}
        <h2 className="text-3xl font-bold text-gray-800">
          Share Your Notes 📤
        </h2>

        <p className="text-gray-600 mt-2 mb-8">
          Upload your study materials and help students learn together.
        </p>

        {/* Upload Form */}
        <form
          onSubmit={handleUpload}
          className="bg-white rounded-2xl shadow-sm p-8 space-y-5"
        >

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Note Title
            </label>
            <input
              type="text"
              placeholder="Enter note title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded-lg p-3 text-gray-800"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Subject
              </label>
              <input
                type="text"
                placeholder="Enter subject name"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full border rounded-lg p-3 text-gray-800"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Semester
              </label>
              <select
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="w-full border rounded-lg p-3 text-gray-700"
                required
              >
                <option value="">Select Semester</option>
                <option value="1">Semester 1</option>
                <option value="2">Semester 2</option>
                <option value="3">Semester 3</option>
                <option value="4">Semester 4</option>
                <option value="5">Semester 5</option>
                <option value="6">Semester 6</option>
                <option value="7">Semester 7</option>
                <option value="8">Semester 8</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Section
              </label>
              <select
                value={section}
                onChange={(e) => setSection(e.target.value)}
                className="w-full border rounded-lg p-3 text-gray-700"
                required
              >
                <option value="">Select Section</option>
                <option value="A">Section A</option>
                <option value="B">Section B</option>
                <option value="C">Section C</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Upload File (PDF, PPT, DOC)
              </label>
              <input
                type="file"
                accept=".pdf,.ppt,.pptx,.doc,.docx"
                onChange={(e) => setFile(e.target.files[0])}
                className="w-full border rounded-lg p-3 text-gray-700"
                required
              />
            </div>

          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Description
            </label>
            <textarea
              placeholder="Write a short description about your notes"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="4"
              className="w-full border rounded-lg p-3 text-gray-800"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800 transition"
          >
            Upload Notes
          </button>

        </form>

        {/* Uploaded Notes */}
        <section className="mt-10">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            My Uploaded Notes
          </h3>

          {uploadedNotes.length === 0 ? (
            <div className="bg-white p-6 rounded-xl text-gray-500 text-center">
              You haven't uploaded any notes yet.
            </div>
          ) : (
            <div className="space-y-4">
              {uploadedNotes.map((note) => (
                <div
                  key={note.id}
                  className="bg-white p-5 rounded-xl shadow-sm"
                >
                  <h4 className="font-semibold text-gray-800">
                    {note.title}
                  </h4>

                  <p className="text-sm text-gray-500 mt-2">
                    {note.subject} | Semester {note.semester} | Section {note.section}
                  </p>

                  <p className="text-sm text-gray-600 mt-2">
                    {note.description}
                  </p>

                  <p className="text-sm text-green-700 mt-2">
                    📄 {note.fileName}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

      </div>
    </main>
  );
}