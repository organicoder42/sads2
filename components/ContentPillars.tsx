import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Microscope, Pill, Cpu, Rocket, Users } from 'lucide-react'

const pillars = [
  {
    title: 'Drug Discovery',
    description: 'AI-accelerated pharmaceutical development and therapeutic design',
    icon: Pill,
    href: '/topics/drug-discovery',
  },
  {
    title: 'Computational Biology',
    description: 'Protein folding, genomics, and molecular simulation breakthroughs',
    icon: Microscope,
    href: '/topics/computational-biology',
  },
  {
    title: 'AI Tools',
    description: 'Machine learning frameworks transforming scientific research',
    icon: Cpu,
    href: '/topics/ai-tools',
  },
  {
    title: 'Future Science',
    description: 'Emerging technologies and the next frontier of discovery',
    icon: Rocket,
    href: '/topics/future-science',
  },
  {
    title: 'Pioneers',
    description: 'Visionaries shaping the intersection of AI and science',
    icon: Users,
    href: '/topics/pioneers',
  },
]

export default function ContentPillars() {
  return (
    <section className="bg-gray-50 py-16 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="mb-8 text-center">
          <h2 className="mb-4 text-3xl font-bold">Explore Topics</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Dive deep into the areas where AI is revolutionizing science
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <Link key={pillar.title} href={pillar.href}>
                <Card className="group h-full transition-all hover:shadow-lg">
                  <CardHeader>
                    <Icon className="mb-4 h-12 w-12 text-science-600 transition-transform group-hover:scale-110 dark:text-science-400" />
                    <CardTitle>{pillar.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-400">{pillar.description}</p>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
