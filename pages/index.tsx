import { useState } from 'react';

export default function Home() {
  const [stats] = useState({
    accuracy: '96%',
    prsProcessed: '5,000+',
    repositories: '500+',
    uptime: '99.9%'
  });

  const features = [
    {
      icon: '💻',
      title: 'Smart Code Analysis',
      description: 'AI-powered analysis across 5+ programming languages'
    },
    {
      icon: '🔒',
      title: 'Security Detection',
      description: 'Identifies vulnerabilities and security issues automatically'
    },
    {
      icon: '⚡',
      title: 'Real-time Feedback',
      description: 'Instant suggestions and improvements for your PRs'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <nav className="p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">AI PR Reviewer</h1>
          <div className="space-x-4">
            <a href="https://github.com/harshitavaghela/ai-pr-reviewer" className="text-gray-300 hover:text-white">GitHub</a>
            <a href="https://harshitaworks.in" className="text-gray-300 hover:text-white">Portfolio</a>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center">
          <h2 className="text-5xl font-bold mb-6">
            AI-Powered Pull Request Reviews
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Automated code review system with 96% accuracy, processing thousands of PRs daily using advanced AI technology.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            <div className="bg-gray-800 p-6 rounded-lg">
              <div className="text-3xl font-bold text-blue-400">{stats.accuracy}</div>
              <div className="text-gray-400">Accuracy</div>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg">
              <div className="text-3xl font-bold text-green-400">{stats.prsProcessed}</div>
              <div className="text-gray-400">PRs Daily</div>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg">
              <div className="text-3xl font-bold text-purple-400">{stats.repositories}</div>
              <div className="text-gray-400">Repositories</div>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg">
              <div className="text-3xl font-bold text-yellow-400">{stats.uptime}</div>
              <div className="text-gray-400">Uptime</div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-800 p-8 rounded-lg">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}