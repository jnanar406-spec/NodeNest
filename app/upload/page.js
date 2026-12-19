
"use client";

import { useState } from "react";
import Link from "next/link";

export default function UploadPage() {
  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    semester: "",
    section: "",
    description: "",
  });

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!file) {
      setError("Please select a file.");
      return;
    }

    const data = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    data.append("uploadedBy", "Student");
    data.append("file", file);

    setLoading(true);

    try {
      const response = await fetch("/api/upload", {
        method: "POST",
        body: data,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Upload failed.");
      }

      setMessage("Note and file uploaded successfully!");

      setFormData({
        title: "",
        subject: "",
        semester: "",
        section: "",
        description: "",
      });

      setFile(null);
      e.target.reset();
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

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
            <Link href="/bookmarks" className="hover:text-green-700">
              Bookmarks
            </Link>
            <Link href="/upload" className="text-green-700">
              Upload Notes
            </Link>
            <Link href="/ai-assistant" className="hover:text-green-700">
              AI Assistant
            </Link>
          </nav>
        </div>
      </header>

      <section className="max-w-3xl mx-auto px-6 py-10">
        <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Upload Study Notes
          </h2>

          <p className="text-gray-500 mb-8">
            Share your study materials with other students.
          </p>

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

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Note Title
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter note title"
                required
                className="w-full border border-gray-300 rounded-lg p-3 text-gray-800 outline-none focus:border-green-600"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Enter subject"
                required
                className="w-full border border-gray-300 rounded-lg p-3 text-gray-800 outline-none focus:border-green-600"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Semester
                </label>
                <select
                  name="semester"
                  value={formData.semester}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 text-gray-800 outline-none focus:border-green-600"
                >
                  <option value="">Select semester</option>
                  {Array.from({ length: 8 }, (_, index) => (
                    <option key={index + 1} value={`Semester ${index + 1}`}>
                      Semester {index + 1}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Section
                </label>
                <select
                  name="section"
                  value={formData.section}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 text-gray-800 outline-none focus:border-green-600"
                >
                  <option value="">Select section</option>
                  {["A", "B", "C", "D"].map((item) => (
                    <option key={item} value={item}>
                      Section {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Add a short description"
                rows="4"
                className="w-full border border-gray-300 rounded-lg p-3 text-gray-800 outline-none focus:border-green-600"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Select Notes File
              </label>
              <input
                type="file"
                accept=".pdf,.ppt,.pptx,.doc,.docx"
                onChange={(e) => setFile(e.target.files[0] || null)}
                required
                className="w-full border border-gray-300 rounded-lg p-3 text-gray-700"
              />
              <p className="text-sm text-gray-500 mt-2">
                Accepted formats: PDF, PPT, PPTX, DOC, DOCX. Maximum size: 10 MB.
              </p>
              {file && (
                <p className="text-sm text-gray-600 mt-2">
                  Selected file: {file.name}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800 transition disabled:opacity-60"
            >
              {loading ? "Uploading..." : "Upload Notes"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
