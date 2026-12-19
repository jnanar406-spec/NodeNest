
import Link from "next/link";

export default function Dashboard() {
  const recentNotes = [
    {
      title: "Data Structures",
      subject: "Computer Science",
      semester: "Semester 3",
      type: "PDF",
    },
    {
      title: "Operating Systems",
      subject: "Computer Science",
      semester: "Semester 3",
      type: "PPT",
    },
    {
      title: "Computer Organization",
      subject: "Computer Science",
      semester: "Semester 3",
      type: "PDF",
    },
  ];

  return (
    <main className="min-h-screen bg-green-50">

      {/* Header */}
      <header className="bg-white shadow-sm px-8 py-5 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-green-800">
          📚 NoteNest
        </h1>

        <nav className="flex gap-6 text-gray-600 font-medium">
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
        </nav>
      </header>

      <div className="max-w-6xl mx-auto p-8">

        {/* Welcome Section */}
        <section className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            Welcome to NoteNest! 👋
          </h2>
          <p className="text-gray-600 mt-2">
            Your learning space to discover and share knowledge.
          </p>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-600">
            <p className="text-gray-500">Total Notes</p>
            <h3 className="text-3xl font-bold text-green-800 mt-2">
              120
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Available study materials
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
            <p className="text-gray-500">Subjects</p>
            <h3 className="text-3xl font-bold text-blue-700 mt-2">
              8
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Different subjects
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-orange-500">
            <p className="text-gray-500">Recent Uploads</p>
            <h3 className="text-3xl font-bold text-orange-600 mt-2">
              15
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Recently shared materials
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            {recentNotes.map((note, index) => (
              <div
                key={index}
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
                    {note.type}
                  </span>
                </div>
              </div>
            ))}

          </div>
        </section>

      </div>
    </main>
  );
}
