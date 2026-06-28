'use client'
import { useState } from 'react'
const TOOLS = [
  { id: 'merge', name: 'Merge PDF', icon: '📎', desc: 'Combine multiple PDFs into one', color: 'from-blue-500 to-cyan-500' },
  { id: 'split', name: 'Split PDF', icon: '✂️', desc: 'Extract pages from a PDF', color: 'from-purple-500 to-pink-500' },
  { id: 'compress', name: 'Compress PDF', icon: '📦', desc: 'Reduce PDF file size', color: 'from-green-500 to-emerald-500' },
  { id: 'convert', name: 'Convert PDF', icon: '🔄', desc: 'Convert to/from PDF format', color: 'from-orange-500 to-red-500' },
]
export default function Home() {
  const [activeTool, setActiveTool] = useState<string | null>(null)
  const [result, setResult] = useState<any>(null)
  const handleAction = async (tool: string) => {
    const res = await fetch(`/api/${tool}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ files: ['test.pdf'] }) })
    const data = await res.json()
    setResult(data)
  }
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-cyan-600 bg-clip-text text-transparent">PDF24</h1>
        <p className="text-gray-400 mb-8">Full free PDF toolbox - no signup required</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {TOOLS.map(t => (
            <div key={t.id} className={`bg-gradient-to-r ${t.color} rounded-2xl p-6 cursor-pointer transition-all hover:scale-105 ${activeTool === t.id ? 'ring-4 ring-white/30' : ''}`}
              onClick={() => setActiveTool(t.id)}>
              <div className="text-4xl mb-3">{t.icon}</div>
              <h3 className="text-xl font-bold mb-1">{t.name}</h3>
              <p className="text-white/80 text-sm">{t.desc}</p>
            </div>
          ))}
        </div>
        {activeTool && (
          <div className="bg-white/10 backdrop-blur rounded-2xl p-8">
            <div className="border-2 border-dashed border-white/30 rounded-xl p-12 text-center mb-6">
              <p className="text-4xl mb-4">📄</p>
              <p className="text-gray-300">Drop files here or click to upload</p>
              <p className="text-gray-500 text-sm mt-2">Supports PDF, DOC, DOCX, images</p>
            </div>
            <button onClick={() => handleAction(activeTool)} className="bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition w-full">
              Process Files
            </button>
            {result && (
              <div className="mt-4 bg-green-900/30 rounded-lg p-4">
                <p className="text-green-400 font-semibold">✅ {result.message}</p>
                {result.result_url && <a href={result.result_url} className="text-cyan-400 underline mt-2 inline-block">Download Result</a>}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  )
}
