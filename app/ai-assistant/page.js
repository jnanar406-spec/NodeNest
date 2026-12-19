"use client";

import { useState } from "react";
import Link from "next/link";

export default function AIAssistant() {
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState("");
  const [activeFeature, setActiveFeature] = useState("Summary");

  function generateContent(e) {
    e.preventDefault();

    if (!topic.trim()) {
      alert("Please enter a topic first.");
      return;
    }

    const responses = {
      Summary: `Here is a sample study summary for ${topic}:\n\n1. Understand the basic definition and concepts.\n2. Learn the important principles and terminology.\n3. Study the working process with examples.\n4. Revise the main points for your examination.\n\nNote: This is a demo response. Connect an AI API to generate topic-specific summaries.`,
      "Important Topics": `Important topics to study for ${topic}:\n\n1. Introduction and basic concepts\n2. Definitions and key terminology\n3. Working principles\n4. Advantages and disadvantages\n5. Applications and examples\n\nNote: These are demo suggestions, not AI-generated topic-specific predictions.`,
      "MCQs": `Practice MCQs for ${topic}:\n\n1. Which is the best way to prepare this topic?\na) Understand the concepts\nb) Skip the basics\nc) Memorise without understanding\nd) Avoid practice\n\nAnswer: a) Understand the concepts\n\nNote: This is a sample question. More topic-specific questions require an AI connection.`,
      "Exam Questions": `Practice exam questions for ${topic}:\n\n1. Define ${topic}.\n2. Explain its important concepts.\n3. Describe its working with a suitable example.\n4. Discuss its applications.\n5. Write its advantages and limitations.\n\nNote: These are demo questions, not actual predicted exam questions.`
    };

    setResult(responses[activeFeature]);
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
          <Link href="/upload" className="hover:text-green-700">
            Upload Notes
          </Link>
          <Link href="/ai-assistant" className="text-green-700">
            AI Assistant
          </Link>
        </nav>
      </header>

      <div className="max-w-4xl mx-auto p-8">

        {/* Heading */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🤖</div>
          <h2 className="text-3xl font-bold text-green-800">
            AI Study Assistant
          </h2>
          <p className="text-gray-600 mt-2">
            Your smart companion for learning and exam preparation.
          </p>
        </div>

        {/* Input Form */}
        <form
          onSubmit={generateContent}
          className="bg-white rounded-2xl shadow-sm p-7"
        >
          <label className="block font-semibold text-gray-700 mb-2">
            Enter a topic or subject
          </label>

          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Example: Data Structures, Operating Systems, Java..."
            rows="3"
            className="w-full border rounded-lg p-4 text-gray-800 outline-none focus:ring-2 focus:ring-green-600"
          />

          <h3 className="font-semibold text-gray-700 mt-6 mb-3">
            Choose what you want to generate
          </h3>

          <div className="grid grid-cols-2 gap-3">
            {["Summary", "Important Topics", "MCQs", "Exam Questions"].map(
              (feature) => (
                <button
                  key={feature}
                  type="button"
                  onClick={() => {
                    setActiveFeature(feature);
                    setResult("");
                  }}
                  className={`p-3 rounded-lg border font-medium transition ${
                    activeFeature === feature
                      ? "bg-green-700 text-white border-green-700"
                      : "bg-white text-green-800 border-green-200 hover:bg-green-50"
                  }`}
                >
                  {feature}
                </button>
              )
            )}
          </div>

          <button
            type="submit"
            className="w-full mt-6 bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800 transition"
          >
            Generate {activeFeature}
          </button>
        </form>

        {/* Result */}
        {result && (
          <section className="bg-white rounded-2xl shadow-sm p-7 mt-7">
            <h3 className="text-xl font-bold text-green-800 mb-4">
              {activeFeature} – {topic}
            </h3>

            <pre className="whitespace-pre-wrap font-sans text-gray-700 leading-7">
              {result}
            </pre>
          </section>
        )}

        <p className="text-center text-sm text-gray-500 mt-7">
          NoteNest AI – Making learning easier and smarter.
        </p>

      </div>
    </main>
  );
}