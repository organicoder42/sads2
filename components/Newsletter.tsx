"use client"

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function Newsletter() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement newsletter subscription
    console.log('Newsletter subscription:', email)
    setEmail('')
  }

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <Card className="bg-gradient-to-br from-science-600 to-tech-600 text-white">
          <CardContent className="p-8 md:p-12">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="mb-4 text-3xl font-bold">Stay Updated</h2>
              <p className="mb-6 text-gray-100">
                Get weekly insights on how AI is accelerating scientific discovery.
                Join our newsletter for the latest articles and breakthroughs.
              </p>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:flex-row">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-white text-gray-900"
                />
                <Button type="submit" size="lg" className="bg-white text-science-900 hover:bg-gray-100">
                  Subscribe
                </Button>
              </form>
              <p className="mt-4 text-sm text-gray-200">
                No spam. Unsubscribe at any time.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
