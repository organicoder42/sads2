import Link from 'next/link'
import { format } from 'date-fns'
import { Calendar, Clock } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

interface ArticleCardProps {
  title: string
  description: string
  date: string
  category: string
  readingTime: string
  slug: string
  featured?: boolean
}

export function ArticleCard({
  title,
  description,
  date,
  category,
  readingTime,
  slug,
  featured,
}: ArticleCardProps) {
  return (
    <Link href={`/articles/${slug}`}>
      <Card className="group h-full transition-all hover:shadow-lg">
        <CardHeader>
          <div className="mb-2 flex items-center gap-2">
            {featured && (
              <Badge variant="secondary" className="bg-tech-100 text-tech-800 dark:bg-tech-900 dark:text-tech-200">
                Featured
              </Badge>
            )}
            <Badge className="bg-science-100 text-science-800 dark:bg-science-900 dark:text-science-200">
              {category}
            </Badge>
          </div>
          <h3 className="text-xl font-bold transition-colors group-hover:text-science-600 dark:group-hover:text-science-400">
            {title}
          </h3>
        </CardHeader>
        <CardContent>
          <p className="mb-4 text-gray-600 dark:text-gray-400">{description}</p>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {format(new Date(date), 'MMM d, yyyy')}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {readingTime}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
