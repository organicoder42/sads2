import Link from 'next/link'
import { getAllCategories, getArticlesByCategory } from '@/lib/content'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Microscope, Pill, Cpu, Rocket, Users } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Topics',
  description: 'Explore articles by topic - Drug Discovery, Computational Biology, AI Tools, Future Science, and Pioneers',
}

const topicIcons: Record<string, any> = {
  'Drug Discovery': Pill,
  'Computational Biology': Microscope,
  'AI Tools': Cpu,
  'Future Science': Rocket,
  'Pioneers': Users,
}

const topicDescriptions: Record<string, string> = {
  'Drug Discovery': 'AI-accelerated pharmaceutical development and therapeutic design',
  'Computational Biology': 'Protein folding, genomics, and molecular simulation breakthroughs',
  'AI Tools': 'Machine learning frameworks transforming scientific research',
  'Future Science': 'Emerging technologies and the next frontier of discovery',
  'Pioneers': 'Visionaries shaping the intersection of AI and science',
}

export default function TopicsPage() {
  const categories = getAllCategories()

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold">Explore Topics</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Dive deep into the areas where AI is revolutionizing science
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => {
          const Icon = topicIcons[category] || Cpu
          const articles = getArticlesByCategory(category)

          return (
            <Link key={category} href={`/topics/${category.toLowerCase().replace(/\s+/g, '-')}`}>
              <Card className="group h-full transition-all hover:shadow-lg">
                <CardHeader>
                  <Icon className="mb-4 h-12 w-12 text-science-600 transition-transform group-hover:scale-110 dark:text-science-400" />
                  <CardTitle className="flex items-center justify-between">
                    {category}
                    <Badge variant="outline">{articles.length}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-400">
                    {topicDescriptions[category] || 'Exploring the frontiers of AI and science'}
                  </p>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>

      {categories.length === 0 && (
        <div className="rounded-lg border-2 border-dashed border-gray-300 p-12 text-center dark:border-gray-700">
          <p className="text-gray-600 dark:text-gray-400">
            No topics yet. Check back soon as we add more content!
          </p>
        </div>
      )}
    </div>
  )
}
