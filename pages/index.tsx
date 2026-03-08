import { useState } from 'react';
import axios from 'axios';

export default function Home() {
  const [prUrl, setPrUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!prUrl.trim()) {
      setError('Please enter a GitHub PR URL');
      return;
    }

    setLoading(true);
    setError('');
    setAnalysis(null);

    try {
      const response = await axios.post('/api/analyze', { prUrl });
      setAnalysis(response.data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to analyze PR');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <nav className="p-6 border-b border-gray-700">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold">🤖 AI PR Reviewer</h1>
          <p className="text-gray-400 mt-2">Analyze GitHub Pull Requests with AI</p>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Input Section */}
        <div className="bg-gray-800 p-8 rounded-lg mb-8">
          <h2 className="text-2xl font-bold mb-4">Analyze a Pull Request</h2>
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Paste GitHub PR URL (e.g., https://github.com/owner/repo/pull/123)"
              value={prUrl}
              onChange={(e) => setPrUrl(e.target.value)}
              className="flex-1 px-4 py-3 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              onKeyPress={(e) => e.key === 'Enter' && handleAnalyze()}
            />
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold disabled:opacity-50"
            >
              {loading ? 'Analyzing...' : 'Analyze'}
            </button>
          </div>
          {error && <p className="text-red-400 mt-4">{error}</p>}
        </div>

        {/* Results Section */}
        {analysis && (
          <div className="space-y-6">
            {/* PR Info */}
            <div className="bg-gray-800 p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">{analysis.title}</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div>
                  <p className="text-gray-400 text-sm">Author</p>
                  <p className="font-semibold">{analysis.author}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Files Changed</p>
                  <p className="font-semibold">{analysis.filesChanged}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Additions</p>
                  <p className="font-semibold text-green-400">+{analysis.additions}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Deletions</p>
                  <p className="font-semibold text-red-400">-{analysis.deletions}</p>
                </div>
              </div>
              {analysis.description && (
                <div>
                  <p className="text-gray-400 text-sm mb-2">Description</p>
                  <p className="text-gray-300">{analysis.description}</p>
                </div>
              )}
            </div>

            {/* AI Review Scores */}
            <div className="bg-gray-800 p-8 rounded-lg">
              <h3 className="text-xl font-bold mb-6">AI Review Analysis</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-gray-700 p-6 rounded-lg">
                  <p className="text-gray-400 text-sm mb-2">Code Quality</p>
                  <div className="flex items-end gap-2">
                    <p className="text-4xl font-bold text-blue-400">{analysis.review.quality}</p>
                    <p className="text-gray-400">/100</p>
                  </div>
                  <div className="w-full bg-gray-600 h-2 rounded mt-3">
                    <div
                      className="bg-blue-500 h-2 rounded"
                      style={{ width: `${analysis.review.quality}%` }}
                    ></div>
                  </div>
                </div>

                <div className="bg-gray-700 p-6 rounded-lg">
                  <p className="text-gray-400 text-sm mb-2">Security</p>
                  <div className="flex items-end gap-2">
                    <p className="text-4xl font-bold text-green-400">{analysis.review.security}</p>
                    <p className="text-gray-400">/100</p>
                  </div>
                  <div className="w-full bg-gray-600 h-2 rounded mt-3">
                    <div
                      className="bg-green-500 h-2 rounded"
                      style={{ width: `${analysis.review.security}%` }}
                    ></div>
                  </div>
                </div>

                <div className="bg-gray-700 p-6 rounded-lg">
                  <p className="text-gray-400 text-sm mb-2">Performance</p>
                  <div className="flex items-end gap-2">
                    <p className="text-4xl font-bold text-yellow-400">{analysis.review.performance}</p>
                    <p className="text-gray-400">/100</p>
                  </div>
                  <div className="w-full bg-gray-600 h-2 rounded mt-3">
                    <div
                      className="bg-yellow-500 h-2 rounded"
                      style={{ width: `${analysis.review.performance}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Suggestions */}
              <div>
                <p className="text-gray-400 text-sm mb-3">Suggestions</p>
                <ul className="space-y-2">
                  {analysis.review.suggestions.map((suggestion: string, idx: number) => (
                    <li key={idx} className="flex gap-3 text-gray-300">
                      <span className="text-blue-400">✓</span>
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Files Changed */}
            <div className="bg-gray-800 p-8 rounded-lg">
              <h3 className="text-xl font-bold mb-6">Files Changed</h3>
              <div className="space-y-3">
                {analysis.files.map((file: any, idx: number) => (
                  <div key={idx} className="bg-gray-700 p-4 rounded-lg flex justify-between items-center">
                    <div className="flex-1">
                      <p className="font-semibold">{file.name}</p>
                      <p className="text-sm text-gray-400">{file.status}</p>
                    </div>
                    <div className="flex gap-4 text-sm">
                      <span className="text-green-400">+{file.additions}</span>
                      <span className="text-red-400">-{file.deletions}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!analysis && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">Enter a GitHub PR URL to get started</p>
            <p className="text-gray-500 text-sm mt-2">Example: https://github.com/facebook/react/pull/27000</p>
          </div>
        )}
      </div>
    </div>
  );
}