import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Glossary',
  description: 'Key terms and concepts in AI, drug discovery, computational biology, and scientific research',
}

const glossaryTerms = [
  {
    term: 'AlphaFold',
    definition:
      'An AI system developed by DeepMind that predicts protein 3D structures from amino acid sequences with unprecedented accuracy, solving a 50-year-old grand challenge in biology.',
  },
  {
    term: 'Computational Biology',
    definition:
      'The application of computational methods and algorithms to analyze and model biological systems, including genomics, proteomics, and molecular dynamics.',
  },
  {
    term: 'Drug Discovery',
    definition:
      'The process of identifying and developing new therapeutic compounds, traditionally taking 10-15 years but increasingly accelerated by AI methods.',
  },
  {
    term: 'Machine Learning',
    definition:
      'A subset of artificial intelligence focused on algorithms that improve through experience and data, enabling computers to learn patterns without explicit programming.',
  },
  {
    term: 'Protein Folding',
    definition:
      'The process by which a protein chain assumes its functional three-dimensional structure from its linear amino acid sequence, critical for understanding biological function.',
  },
  {
    term: 'Isomorphic Labs',
    definition:
      'An AI-first drug discovery company founded by Demis Hassabis, applying DeepMind\'s AI capabilities to revolutionize pharmaceutical development.',
  },
  {
    term: 'Target Identification',
    definition:
      'The process of identifying biological molecules (usually proteins) that are involved in a disease and could be modulated by a drug.',
  },
  {
    term: 'Deep Learning',
    definition:
      'A class of machine learning algorithms that use multi-layered neural networks to progressively extract higher-level features from raw input.',
  },
  {
    term: 'Molecular Dynamics',
    definition:
      'Computer simulations that model the physical movements of atoms and molecules over time, used to study protein behavior and drug interactions.',
  },
  {
    term: 'Genomics',
    definition:
      'The study of the complete set of DNA (including all genes) in an organism, increasingly analyzed using AI to identify disease markers and therapeutic targets.',
  },
  {
    term: 'Neural Network',
    definition:
      'A computing system inspired by biological neural networks, consisting of interconnected nodes (neurons) that can learn to perform tasks by considering examples.',
  },
  {
    term: 'Structural Biology',
    definition:
      'A branch of molecular biology studying the molecular structure and dynamics of biological macromolecules, particularly how structures relate to function.',
  },
]

export default function GlossaryPage() {
  // Sort terms alphabetically
  const sortedTerms = [...glossaryTerms].sort((a, b) => a.term.localeCompare(b.term))

  // Group by first letter
  const groupedTerms = sortedTerms.reduce(
    (acc, term) => {
      const firstLetter = term.term[0].toUpperCase()
      if (!acc[firstLetter]) {
        acc[firstLetter] = []
      }
      acc[firstLetter].push(term)
      return acc
    },
    {} as Record<string, typeof glossaryTerms>
  )

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold">Glossary</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Key terms and concepts in AI-driven scientific discovery
        </p>
      </div>

      {/* Alphabetical Navigation */}
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {Object.keys(groupedTerms)
          .sort()
          .map((letter) => (
            <a
              key={letter}
              href={`#${letter}`}
              className="rounded-lg bg-science-100 px-3 py-1 text-sm font-semibold text-science-800 transition-colors hover:bg-science-200 dark:bg-science-900 dark:text-science-200 dark:hover:bg-science-800"
            >
              {letter}
            </a>
          ))}
      </div>

      <Separator className="mb-8" />

      {/* Terms by Letter */}
      <div className="space-y-8">
        {Object.keys(groupedTerms)
          .sort()
          .map((letter) => (
            <div key={letter} id={letter}>
              <h2 className="mb-4 text-2xl font-bold text-science-600 dark:text-science-400">
                {letter}
              </h2>
              <div className="space-y-4">
                {groupedTerms[letter].map((item) => (
                  <Card key={item.term}>
                    <CardHeader>
                      <CardTitle className="text-xl">{item.term}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 dark:text-gray-400">{item.definition}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
      </div>
    </div>
  )
}
