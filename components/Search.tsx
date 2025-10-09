"use client"

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Search as SearchIcon, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface SearchResult {
  slug: string
  title: string
  description: string
  category: string
  date: string
  readingTime: string
}

export default function Search() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Close search on escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        setQuery('')
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [])

  // Search functionality
  useEffect(() => {
    const searchArticles = async () => {
      if (query.length < 2) {
        setResults([])
        return
      }

      setIsLoading(true)
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
        const data = await response.json()
        setResults(data.results || [])
      } catch (error) {
        console.error('Search error:', error)
        setResults([])
      } finally {
        setIsLoading(false)
      }
    }

    const debounce = setTimeout(searchArticles, 300)
    return () => clearTimeout(debounce)
  }, [query])

  const handleResultClick = (slug: string) => {
    router.push(`/articles/${slug}`)
    setIsOpen(false)
    setQuery('')
  }

  return (
    <div ref={searchRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm text-gray-600 transition-colors hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
        aria-label="Search articles"
      >
        <SearchIcon className="h-4 w-4" />
        <span className="hidden md:inline">Search...</span>
        <kbd className="hidden rounded border bg-gray-100 px-2 py-0.5 text-xs dark:bg-gray-800 md:inline">
          ⌘K
        </kbd>
      </button>

      {isOpen && (
        <Card className="absolute right-0 top-12 z-50 w-[90vw] max-w-lg overflow-hidden shadow-xl md:w-[500px]">
          <div className="flex items-center gap-2 border-b p-4">
            <SearchIcon className="h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search articles..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="border-0 focus-visible:ring-0"
              autoFocus
            />
            <button
              onClick={() => {
                setIsOpen(false)
                setQuery('')
              }}
              className="rounded-lg p-1 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-[400px] overflow-y-auto p-2">
            {query.length < 2 && (
              <div className="p-4 text-center text-sm text-gray-500">
                Type at least 2 characters to search
              </div>
            )}

            {isLoading && (
              <div className="p-4 text-center text-sm text-gray-500">Searching...</div>
            )}

            {!isLoading && query.length >= 2 && results.length === 0 && (
              <div className="p-4 text-center text-sm text-gray-500">
                No articles found for &quot;{query}&quot;
              </div>
            )}

            {!isLoading && results.length > 0 && (
              <div className="space-y-1">
                {results.map((result) => (
                  <button
                    key={result.slug}
                    onClick={() => handleResultClick(result.slug)}
                    className="w-full rounded-lg p-3 text-left transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    <div className="mb-1 flex items-center gap-2">
                      <h3 className="font-semibold">{result.title}</h3>
                      <Badge variant="outline" className="text-xs">
                        {result.category}
                      </Badge>
                    </div>
                    <p className="line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
                      {result.description}
                    </p>
                    <div className="mt-1 text-xs text-gray-500">{result.readingTime}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  )
}
