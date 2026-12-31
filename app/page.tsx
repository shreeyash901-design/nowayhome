export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          Built with AI Studio
        </h1>
        <p className="text-xl mb-8">
          The fastest path from prompt to production with Gemini.
        </p>
        <a
          href="https://aistudio.google.com/apps"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          Start building
        </a>
      </div>
    </main>
  )
}
