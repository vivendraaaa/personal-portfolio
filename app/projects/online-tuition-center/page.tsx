import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

export const metadata = {
  title: 'Online Tuition Center Management - Vivendra',
  description: 'Designed a management system handling student records, classes and payments',
}

export default function OnlineTuitionCenterProject() {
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
              src="/videos/pythonfast.mp4"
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
            <h1 className="text-3xl font-medium mb-2">Online Tuition Center Management</h1>
            <p className="text-muted-foreground text-sm mb-4">2025</p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Designed a management system handling student records, classes and payments. Implemented file/database handling for structured data storage. This system provides a comprehensive solution for managing tuition center operations efficiently.
            </p>
          </div>

          {/* Tech Tags */}
          <div className="flex flex-wrap gap-2">
            {['Python'].map((t) => (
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
