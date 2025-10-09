import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { FileQuestion, Home, Search } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 py-12 text-center">
      <FileQuestion className="mb-6 h-24 w-24 text-gray-400" />
      <h1 className="mb-4 text-4xl font-bold">404 - Page Not Found</h1>
      <p className="mb-8 max-w-md text-lg text-gray-600 dark:text-gray-400">
        The page you&apos;re looking for doesn&apos;t exist. It may have been moved or deleted.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link href="/">
          <Button size="lg" className="gap-2">
            <Home className="h-5 w-5" />
            Go Home
          </Button>
        </Link>
        <Link href="/articles">
          <Button size="lg" variant="outline" className="gap-2">
            <Search className="h-5 w-5" />
            Browse Articles
          </Button>
        </Link>
      </div>

      <div className="mt-12">
        <h2 className="mb-4 text-xl font-semibold">Popular Pages:</h2>
        <div className="flex flex-wrap justify-center gap-2">
          <Link href="/topics" className="text-science-600 hover:underline dark:text-science-400">
            Topics
          </Link>
          <span className="text-gray-400">•</span>
          <Link href="/glossary" className="text-science-600 hover:underline dark:text-science-400">
            Glossary
          </Link>
          <span className="text-gray-400">•</span>
          <Link href="/about" className="text-science-600 hover:underline dark:text-science-400">
            About
          </Link>
        </div>
      </div>
    </div>
  )
}
