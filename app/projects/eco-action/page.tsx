import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

export const metadata = {
  title: 'Eco-Action Website - Vivendra',
  description: 'Environmental awareness platform for tracking campaigns and user submissions',
}

export default function EcoActionProject() {
  return (
    <div className="min-h-screen bg-background text-foreground font-mono">
      {/* Back Header */}
      <div className="max-w-5xl mx-auto px-6 py-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="text-sm">back</span>
        </Link>
      </div>

      {/* Detail View */}
      <div className="max-w-3xl mx-auto px-6 pb-16">
        {/* Featured Media */}
          <div className="w-full bg-muted rounded-lg overflow-hidden border border-border mb-8">
            <video
              src="/videos/greenify.mp4"
              controls
              playsInline
              muted
              autoPlay
              loop
              className="w-full h-auto"
            />
        </div>

        {/* Project Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-medium mb-2">Eco-Action Website</h1>
            <p className="text-muted-foreground text-sm mb-4">2026</p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Environmental awareness platform for tracking campaigns and user submissions. This platform enables users to participate in environmental initiatives and track the impact of their actions.
            </p>
          </div>

          {/* Tech Tags */}
          <div className="flex flex-wrap gap-2">
            {['HTML', 'PHP', 'JavaScript', 'CSS', 'SQL'].map((t) => (
              <span key={t} className="px-3 py-1 bg-muted text-muted-foreground text-xs rounded border border-border">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-6 py-16 text-center text-muted-foreground text-xs border-t border-border">
        <p>built with next.js, react and tailwind css</p>
      </footer>
    </div>
  )
}
