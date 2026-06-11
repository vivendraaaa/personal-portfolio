import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

const projects = [
  {
    id: 1,
    slug: 'e-waste',
    title: 'E-Waste Management System',
    year: '2026',
    description: 'Website for managing electronic waste - built with HTML, PHP, JavaScript, CSS, and SQL',
    tech: ['HTML', 'PHP', 'JavaScript', 'CSS', 'SQL'],
    media: {
      src: '',
      alt: 'E-Waste Management System',
      type: 'image' as const,
    },
  },
  {
    id: 2,
    slug: 'eco-action',
    title: 'Eco-Action Website',
    year: '2026',
    description: 'Environmental awareness platform for tracking campaigns and user submissions',
    tech: ['HTML', 'PHP', 'JavaScript', 'CSS', 'SQL'],
    media: {
      src: '',
      alt: 'Eco-Action Website',
      type: 'image' as const,
    },
  },
  {
    id: 3,
    slug: 'iot-parking',
    title: 'IoT Smart Parking System',
    year: '2025',
    description: 'Real-time hardware-software integration with sensor-based vehicle detection',
    tech: ['Arduino', 'ESP32', 'IoT', 'C++', 'Embedded Systems'],
    media: {
      src: '',
      alt: 'Smart Parking System',
      type: 'image' as const,
    },
  },
  {
    id: 4,
    slug: 'hospital-system',
    title: 'Hospital Management System',
    year: '2025',
    description: 'Desktop application demonstrating OOP principles with patient records and scheduling',
    tech: ['Java', 'NetBeans', 'OOP', 'Database Design'],
    media: {
      src: '',
      alt: 'Hospital Management System',
      type: 'image' as const,
    },
  },
  {
    id: 5,
    slug: 'budget-tracker',
    title: 'Budget Tracker API @ GDGAPU',
    year: '2025',
    description: 'Backend API built during Google AI Bootcamp using FastAPI',
    tech: ['FastAPI', 'Python', 'REST API', 'MongoDB'],
    media: {
      src: '/videos/budgettracker.mp4',
      alt: 'Budget Tracker API @ GDGAPU',
      type: 'video' as const,
    },
  },
  {
    id: 6,
    slug: 'airline-system',
    title: 'Airline Ticketing System',
    year: '2025',
    description: 'Relational database with complex SQL queries and ERD modeling',
    tech: ['SQL', 'Database Design', 'PostgreSQL', 'ERD'],
    media: {
      src: '/videos/Dbms.mp4',
      alt: 'Airline Ticketing System',
      type: 'video' as const,
    },
  },
  {
    id: 7,
    slug: 'online-tuition-center',
    title: 'Online Tuition Center Management',
    year: '2025',
    description: 'Designed a management system handling student records, classes and payments',
    tech: ['Python'],
    media: {
      src: '/videos/pythonfast.mp4',
      alt: 'Online Tuition Center Management',
      type: 'video' as const,
    },
  },
  {
    id: 8,
    slug: 'smart-chatbot',
    title: 'Smart Chatbot & Tools Workshop @ APUAPAC',
    year: '2025',
    description: 'Learned fundamentals of building chatbots and automation tools using Python in a workshop organized by APUAPAC.',
    tech: ['Python', 'Chatbot Development', 'APUAPAC Workshop'],
    media: {
      src: '/videos/chatbot.mp4',
      alt: 'Smart Chatbot & Tools Workshop @ APUAPAC',
      type: 'video' as const,
    },
  },
    {
    id: 9,
    slug: 'system-design',
    title: 'Club System Design Project',
    year: '2025',
    description: 'Designed a sample mobile & desktop application interface for clubs to manage members and events. Created wireframes and prototypes using Figma to demonstrate the user flow and interface design.',
    tech: ['Figma', 'UI/UX Design', 'System Design'],
    media: {
      src: '/videos/syad.mp4',
      alt: 'Club System Design Project',
      type: 'video' as const,
    },
  },
    {
    id: 10,
    slug: 'app-redesign',
    title: 'Enhanced Taobao App Redesign',
    year: '2025',
    description: 'Redesigned the Taobao mobile application interface to improve user experience and functionality. Delivered a modern and intuitive design that enhances the shopping experience for users while maintaining brand consistency.',
    tech: ['Figma', 'UI/UX Design', 'App Redesign'],
    media: {
      src: '/videos/uiux.mp4',
      alt: 'Enhanced Taobao App Redesign',
      type: 'video' as const,
    },
  }

]

export default async function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const projectId = parseInt(id)
  const project = projects.find(p => p.id === projectId || p.slug === id)

  if (!project) {
    return (
      <div className="min-h-screen bg-background text-foreground font-mono flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl mb-4">project not found</h1>
          <Link href="/" className="text-primary hover:underline">back home</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-mono">
      {/* Back Button */}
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
          {project.media.src ? (
            project.media.type === 'image' ? (
              <Image
                src={project.media.src}
                alt={project.media.alt}
                width={800}
                height={450}
                className="w-full h-auto object-cover"
              />
            ) : (
              <video
                src={project.media.src}
                controls
                muted
                playsInline
                autoPlay
                className="w-full h-auto"
              />
            )
          ) : (
            <div className="aspect-video w-full flex items-center justify-center text-sm text-muted-foreground">
              {project.media.alt}
            </div>
          )}
        </div>

        {/* Project Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-medium mb-2">{project.title}</h1>
            <p className="text-muted-foreground text-sm mb-4">{project.year}</p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Tech Tags */}
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t, i) => (
              <span key={i} className="px-3 py-1 bg-muted text-muted-foreground text-xs rounded border border-border">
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
