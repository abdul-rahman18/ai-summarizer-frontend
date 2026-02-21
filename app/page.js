"use client"
import { useState } from "react"

export default function Home() {
  const [text, setText] = useState("")
  const [summary, setSummary] = useState("")
  const [length, setLength] = useState(150)

  const summarize = async () => {
    const res = await fetch("http://127.0.0.1:8000/summarize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        min_length: 50,
        max_length: length
      })
    })

    const data = await res.json()
    setSummary(data.summary)
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-4">AI Text Summarizer</h1>

      <textarea
        className="w-full p-4 rounded bg-gray-800"
        rows={6}
        placeholder="Paste your text..."
        onChange={(e) => setText(e.target.value)}
      />

      <div className="my-4">
        <label>Summary Length: {length}</label>
        <input
          type="range"
          min="50"
          max="300"
          value={length}
          onChange={(e) => setLength(e.target.value)}
        />
      </div>

      <button
        onClick={summarize}
        className="bg-blue-600 px-4 py-2 rounded"
      >
        Summarize
      </button>

      {summary && (
        <div className="mt-6 bg-gray-800 p-4 rounded">
          <p>{summary}</p>
          <button
            onClick={() => navigator.clipboard.writeText(summary)}
            className="mt-2 bg-green-600 px-3 py-1 rounded"
          >
            Copy
          </button>
        </div>
      )}
    </div>
  )
}