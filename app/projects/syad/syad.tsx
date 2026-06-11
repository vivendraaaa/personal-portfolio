import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

export const metadata = {
  title: 'Club System Design Project - Vivendra',
  description: 'Designed a sample mobile & desktop application interface for clubs to manage members and events. Created wireframes and prototypes using Figma to demonstrate the user flow and interface design.',
}

export default function SmartChatbotProject() {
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
              src="/videos/syad.mp4"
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
            <h1 className="text-3xl font-medium mb-2">Club System Design Project</h1>
            <p className="text-muted-foreground text-sm mb-4">2025</p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Designed a sample mobile & desktop application interface for clubs to manage members and events. Created wireframes and prototypes using Figma to demonstrate the user flow and interface design.
            </p>
          </div>

          {/* Tech Tags */}
          <div className="flex flex-wrap gap-2">
            {['Figma', 'UI/UX Design', 'System Design'].map((t) => (
              <span key={t} className="px-3 py-1 bg-muted text-muted-foreground text-xs rounded border border-border">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-6 py-16 text-center text-muted-foreground text-xs border-t border-border">
        <p>built with next.js react and tailwind css</p>
      </footer>
    </div>
  )
}
