import { NextResponse } from 'next/server'
import { getAllArticles } from '@/lib/content'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q')?.toLowerCase() || ''

  if (!query || query.length < 2) {
    return NextResponse.json({ results: [] })
  }

  const allArticles = getAllArticles()

  // Search in title, description, category, and tags
  const results = allArticles.filter((article) => {
    const searchableText = [
      article.title,
      article.description,
      article.category,
      ...article.tags,
    ]
      .join(' ')
      .toLowerCase()

    return searchableText.includes(query)
  })

  // Return limited fields for performance
  const formattedResults = results.slice(0, 10).map((article) => ({
    slug: article.slug,
    title: article.title,
    description: article.description,
    category: article.category,
    date: article.date,
    readingTime: article.readingTime,
  }))

  return NextResponse.json({ results: formattedResults })
}
