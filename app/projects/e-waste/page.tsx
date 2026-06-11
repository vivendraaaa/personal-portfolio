import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

export const metadata = {
  title: 'E-Waste Management System - Vivendra',
  description: 'Website for managing electronic waste - built with HTML, PHP, JavaScript, CSS, and SQL',
}

export default function EWasteProject() {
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
          <div className="aspect-video w-full flex items-center justify-center text-sm text-muted-foreground bg-muted">
            [E-Waste Management System Media]
          </div>
        </div>

        {/* Project Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-medium mb-2">E-Waste Management System</h1>
            <p className="text-muted-foreground text-sm mb-4">2026</p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Website for managing electronic waste - built with HTML, PHP, JavaScript, CSS, and SQL. This system helps organizations track and manage their electronic waste disposal process efficiently.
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
