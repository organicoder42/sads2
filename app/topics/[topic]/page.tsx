import { notFound } from 'next/navigation'
import { getAllCategories, getArticlesByCategory } from '@/lib/content'
import { ArticleCard } from '@/components/ArticleCard'
import { Microscope, Pill, Cpu, Rocket, Users } from 'lucide-react'
import type { Metadata } from 'next'

const topicIcons: Record<string, any> = {
  'drug-discovery': Pill,
  'computational-biology': Microscope,
  'ai-tools': Cpu,
  'future-science': Rocket,
  'pioneers': Users,
}

const topicTitles: Record<string, string> = {
  'drug-discovery': 'Drug Discovery',
  'computational-biology': 'Computational Biology',
  'ai-tools': 'AI Tools',
  'future-science': 'Future Science',
  'pioneers': 'Pioneers',
}

const topicDescriptions: Record<string, string> = {
  'drug-discovery': 'Exploring how AI is revolutionizing pharmaceutical development, from target identification to clinical trials',
  'computational-biology': 'Breakthroughs in protein folding, genomics, and molecular simulation powered by machine learning',
  'ai-tools': 'The frameworks, models, and platforms enabling scientific AI research and discovery',
  'future-science': 'Emerging technologies and the next frontier of AI-accelerated scientific discovery',
  'pioneers': 'The visionaries and organizations leading the AI science revolution',
}

export async function generateStaticParams() {
  return [
    { topic: 'drug-discovery' },
    { topic: 'computational-biology' },
    { topic: 'ai-tools' },
    { topic: 'future-science' },
    { topic: 'pioneers' },
  ]
}

export async function generateMetadata({ params }: { params: { topic: string } }): Promise<Metadata> {
  const title = topicTitles[params.topic]

  if (!title) {
    return {
      title: 'Topic Not Found',
    }
  }

  return {
    title,
    description: topicDescriptions[params.topic],
  }
}

export default function TopicPage({ params }: { params: { topic: string } }) {
  const topicSlug = params.topic
  const title = topicTitles[topicSlug]

  if (!title) {
    notFound()
  }

  // Convert slug back to category name
  const categoryMap: Record<string, string> = {
    'drug-discovery': 'Drug Discovery',
    'computational-biology': 'Computational Biology',
    'ai-tools': 'AI Tools',
    'future-science': 'Future Science',
    'pioneers': 'Pioneers',
  }

  const category = categoryMap[topicSlug]
  const articles = getArticlesByCategory(category)
  const Icon = topicIcons[topicSlug] || Cpu

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12">
        <div className="mb-6 flex items-center gap-4">
          <Icon className="h-12 w-12 text-science-600 dark:text-science-400" />
          <div>
            <h1 className="text-4xl font-bold">{title}</h1>
            <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
              {topicDescriptions[topicSlug]}
            </p>
          </div>
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400">
          {articles.length} {articles.length === 1 ? 'article' : 'articles'}
        </div>
      </div>

      {articles.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard
              key={article.slug}
              title={article.title}
              description={article.description}
              date={article.date}
              category={article.category}
              readingTime={article.readingTime}
              slug={article.slug}
              featured={article.featured}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border-2 border-dashed border-gray-300 p-12 text-center dark:border-gray-700">
          <p className="text-gray-600 dark:text-gray-400">
            No articles in this topic yet. Check back soon!
          </p>
        </div>
      )}
    </div>
  )
}
