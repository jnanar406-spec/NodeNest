
"use client";

import { useState } from "react";
import Link from "next/link";

const features = [
  "Summary",
  "Important Topics",
  "MCQs",
  "Exam Questions",
];

export default function AIAssistantPage() {
  const [feature, setFeature] = useState("Summary");
  const [topic, setTopic] = useState("");
  const [material, setMaterial] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generateResponse(e) {
    e.preventDefault();

    if (!topic.trim() && !material.trim()) {
      setError("Please enter a topic or paste your study material.");
      return;
    }

    setLoading(true);
    setError("");
    setAnswer("");

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          feature,
          topic,
          material,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to generate a response."
        );
      }

      setAnswer(result.answer);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  async function copyResponse() {
    try {
      await navigator.clipboard.writeText(answer);
      alert("Response copied successfully!");
    } catch {
      setError("Unable to copy the response.");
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
            <Link href="/upload" className="hover:text-green-700">
              Upload Notes
            </Link>
            <Link href="/ai-assistant" className="text-green-700">
              AI Assistant
            </Link>
          </nav>
        </div>
      </header>

      <section className="max-w-4xl mx-auto px-6 py-10">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            AI Study Assistant
          </h2>

          <p className="text-gray-600 mt-2">
            Learn smarter with AI-powered study assistance.
          </p>
        </div>

        <form
          onSubmit={generateResponse}
          className="bg-white rounded-xl shadow-sm p-6 md:p-8"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Choose an AI feature
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-7">
            {features.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setFeature(item);
                  setAnswer("");
                  setError("");
                }}
                className={`p-3 rounded-lg border text-sm font-medium transition ${
                  feature === item
                    ? "bg-green-700 text-white border-green-700"
                    : "bg-white text-gray-700 border-gray-300 hover:border-green-600"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mb-5">
            <label className="block text-gray-700 font-medium mb-2">
              Topic
            </label>

            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Example: Operating System - Memory Management"
              className="w-full border border-gray-300 rounded-lg p-3 text-gray-800 outline-none focus:border-green-600"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2">
              Study Material (Optional)
            </label>

            <textarea
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
              rows={7}
              maxLength={20000}
              placeholder="Paste your notes or study material here..."
              className="w-full border border-gray-300 rounded-lg p-3 text-gray-800 outline-none focus:border-green-600 resize-y"
            />

            <p className="text-xs text-gray-400 text-right mt-1">
              {material.length}/20000 characters
            </p>
          </div>

          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-5 break-words">
              <p className="font-semibold">AI Error</p>
              <p className="text-sm mt-1">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800 disabled:opacity-60"
          >
            {loading ? "Generating..." : `Generate ${feature}`}
          </button>
        </form>

        {loading && (
          <div className="bg-white rounded-xl p-6 mt-6 text-center shadow-sm">
            <p className="text-green-700 font-medium">
              Your AI study material is being generated...
            </p>
          </div>
        )}

        {answer && (
          <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 mt-6">
            <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
              <h3 className="text-xl font-bold text-gray-800">
                {feature} Result
              </h3>

              <button
                type="button"
                onClick={copyResponse}
                className="text-sm text-green-700 font-medium hover:text-green-900"
              >
                Copy Response
              </button>
            </div>

            <div className="text-gray-700 whitespace-pre-wrap leading-7 break-words">
              {answer}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
