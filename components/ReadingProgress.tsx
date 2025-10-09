"use client"

import { useEffect, useState } from 'react'

export default function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const updateProgress = () => {
      const article = document.querySelector('article')
      if (!article) return

      const windowHeight = window.innerHeight
      const documentHeight = article.scrollHeight
      const scrollTop = window.scrollY
      const articleTop = article.offsetTop

      const scrolled = scrollTop - articleTop
      const total = documentHeight - windowHeight

      const percentage = Math.min(Math.max((scrolled / total) * 100, 0), 100)
      setProgress(percentage)
    }

    window.addEventListener('scroll', updateProgress)
    updateProgress()

    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  return (
    <div className="fixed left-0 top-0 z-50 h-1 w-full bg-gray-200 dark:bg-gray-800">
      <div
        className="h-full bg-gradient-to-r from-science-600 to-tech-600 transition-all duration-150"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}
