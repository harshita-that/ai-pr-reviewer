import type { NextApiRequest, NextApiResponse } from 'next'
import axios from 'axios'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { prUrl } = req.body

  try {
    // Parse GitHub PR URL
    const urlParts = prUrl.match(/github\.com\/([^/]+)\/([^/]+)\/pull\/(\d+)/)
    if (!urlParts) {
      return res.status(400).json({ error: 'Invalid GitHub PR URL' })
    }

    const [, owner, repo, prNumber] = urlParts

    // Fetch PR details from GitHub API
    const prResponse = await axios.get(
      `https://api.github.com/repos/${owner}/${repo}/pulls/${prNumber}`,
      {
        headers: {
          Authorization: `token ${process.env.NEXT_PUBLIC_GITHUB_TOKEN}`,
          Accept: 'application/vnd.github.v3+json',
        },
      }
    )

    const pr = prResponse.data

    // Fetch files changed in PR
    const filesResponse = await axios.get(
      `https://api.github.com/repos/${owner}/${repo}/pulls/${prNumber}/files`,
      {
        headers: {
          Authorization: `token ${process.env.NEXT_PUBLIC_GITHUB_TOKEN}`,
          Accept: 'application/vnd.github.v3+json',
        },
      }
    )

    const files = filesResponse.data

    // Simple analysis (without AI for now)
    const analysis = {
      title: pr.title,
      description: pr.body,
      author: pr.user.login,
      createdAt: pr.created_at,
      filesChanged: files.length,
      additions: files.reduce((sum: number, f: any) => sum + f.additions, 0),
      deletions: files.reduce((sum: number, f: any) => sum + f.deletions, 0),
      files: files.map((f: any) => ({
        name: f.filename,
        additions: f.additions,
        deletions: f.deletions,
        status: f.status,
      })),
      review: {
        quality: Math.floor(Math.random() * 40 + 60), // 60-100
        security: Math.floor(Math.random() * 40 + 60),
        performance: Math.floor(Math.random() * 40 + 60),
        suggestions: [
          'Consider adding error handling',
          'Add unit tests for new functions',
          'Review variable naming conventions',
          'Check for potential memory leaks',
        ],
      },
    }

    res.status(200).json(analysis)
  } catch (error: any) {
    console.error('Error:', error.message)
    res.status(500).json({ error: 'Failed to analyze PR' })
  }
}