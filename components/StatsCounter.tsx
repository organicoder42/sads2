"use client"

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface Stat {
  label: string
  value: number
  suffix?: string
}

interface StatsCounterProps {
  stats: Stat[]
}

export default function StatsCounter({ stats }: StatsCounterProps) {
  const [counters, setCounters] = useState(stats.map(() => 0))

  useEffect(() => {
    const duration = 2000 // 2 seconds
    const steps = 60
    const interval = duration / steps

    const increments = stats.map((stat) => stat.value / steps)

    let currentStep = 0
    const timer = setInterval(() => {
      currentStep++
      setCounters((prev) =>
        prev.map((_, index) =>
          Math.min(Math.floor(increments[index] * currentStep), stats[index].value)
        )
      )

      if (currentStep >= steps) {
        clearInterval(timer)
        setCounters(stats.map((stat) => stat.value))
      }
    }, interval)

    return () => clearInterval(timer)
  }, [stats])

  return (
    <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="text-center"
        >
          <div className="mb-2 text-3xl font-bold text-white md:text-4xl">
            {counters[index]}
            {stat.suffix}
          </div>
          <div className="text-sm text-gray-200 md:text-base">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  )
}
