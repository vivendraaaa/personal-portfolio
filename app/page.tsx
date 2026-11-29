'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface Project {
  id: number
  slug: string
  title: string
  year: string
  description: string
  tech: string[]
  githubUrl?: string
  media: {
    src: string
    alt: string
    type: 'image' | 'video'
  }
}

export default function Portfolio() {
  const [searchQuery, setSearchQuery] = useState('')

  const projects: Project[] = [
    {
      id: 1,
      title: 'E-Waste Management System (under development)',
      year: '2026',
      description: 'Website for managing electronic waste - built with HTML, PHP, JavaScript, CSS and SQL',
      tech: ['HTML', 'PHP', 'JavaScript', 'CSS', 'SQL'],
      githubUrl: 'https://github.com/vivendraaaa/E-Waste-Management-System',
      slug: 'e-waste',
      media: {
        src: '',
        alt: 'E-Waste Management System',
        type: 'image',
      },
    },
    {
      id: 2,
      title: 'Eco-Action Website',
      year: '2026',
      description: 'Environmental awareness platform for tracking campaigns and user submissions',
      tech: ['HTML', 'PHP', 'JavaScript', 'CSS', 'SQL'],
      githubUrl: 'https://github.com/vivendraaaa/Greenify',
      slug: 'eco-action',
      media: {
        src: '/videos/greenify.mp4',
        alt: 'Eco-Action Website',
        type: 'video',
      },
    },
    {
      id: 3,
      title: 'IoT Smart Parking System',
      year: '2025',
      description: 'Real-time hardware-software integration with sensor-based vehicle detection',
      tech: ['Arduino', 'ESP32', 'IoT', 'C++', 'Embedded Systems'],
      githubUrl: 'https://github.com/vivendraaaa/iot-parking-system',
      slug: 'iot-parking',
      media: {
        src: '/videos/iotproject.mp4',
        alt: 'Smart Parking System',
        type: 'video',
      },
    },
    {
      id: 4,
      title: 'Hospital Management System',
      year: '2025',
      description: 'Desktop application demonstrating OOP principles with patient records and scheduling',
      tech: ['Java', 'NetBeans', 'OOP', 'Database Design'],
      githubUrl: 'https://github.com/vivendraaaa/Hospital-Management-System-Java',
      slug: 'hospital-system',
      media: {
        src: '/videos/Oopfast.mp4',
        alt: 'Hospital Management System',
        type: 'video',
      },
    },
    {
      id: 5,
      title: 'Budget Tracker API @ GDGAPU',
      year: '2025',
      description: 'Backend API built during Google AI Bootcamp using FastAPI',
      tech: ['FastAPI', 'Python', 'REST API', 'Bruno'],
      githubUrl: 'https://github.com/vivendraaaa/budget-tracker-app',
      slug: 'budget-tracker',
      media: {
        src: '/videos/budgettracker.mp4',
        alt: 'Budget Tracker API',
        type: 'video',
      },
    },
    {
      id: 6,
      title: 'Airline Ticketing System',
      year: '2025',
      description: 'Relational database with complex SQL queries and ERD modeling',
      tech: ['SQL', 'Database Design', 'ERD'],
      githubUrl: 'https://github.com/vivendraaaa/Airline-Ticketing-Management-System',
      slug: 'airline-system',
      media: {
        src: '/videos/Dbms.mp4',
        alt: 'Airline Ticketing System',
        type: 'video',
      },
    },
    {
      id: 7,
      title: 'Online Tuition Center Management',
      year: '2025',
      description: 'Designed a management system handling student records, classes and payments',
      tech: ['Python'],
      githubUrl: 'https://github.com/vivendraaaa/Online-Tuition-Center-Management',
      slug: 'online-tuition-center',
      media: {
        src: '/videos/pythonfast.mp4',
        alt: 'Online Tuition Center Management',
        type: 'video',
      },
    },
    {
      id: 8,
      title: 'Smart Chatbot & Tools Workshop @ APUAPAC',
      year: '2025',
      description: 'Learned fundamentals of building chatbots and automation tools using Python in a workshop organized by APUAPAC.',
      tech: ['Python', 'Chatbot Development', 'APUAPAC Workshop'],
      githubUrl: 'https://github.com/vivendraaaa/Smart-Chatbots-n-Tools',
      slug: 'smart-chatbot',
      media: {
        src: '/videos/chatbot.mp4',
        alt: 'Smart Chatbot & Tools Workshop @ APUAPAC',
        type: 'video',
      },
    },
    {
      id: 9,
      title: 'Club System Design Project',
      year: '2025',
      description: 'Designed a sample mobile & desktop application interface for clubs to manage members and events.',
      tech: ['Figma', 'UI/UX Design', 'System Design'],
      slug: 'system-design',
      media: {
        src: '/videos/syad.mp4',
        alt: 'Club System Design Project',
        type: 'video',
      },
    },
    {
      id: 10,
      title: 'Enhanced Taobao App Redesign',
      year: '2025',
      description: 'Redesigned the Taobao mobile application interface to improve user experience and functionality.',
      tech: ['Figma', 'UI/UX Design', 'App Redesign'],
      slug: 'app-redesign',
      media: {
        src: '/videos/uiux.mp4',
        alt: 'Enhanced Taobao App Redesign',
        type: 'video',
      },
    }

  ]

  const filteredProjects = useMemo(() => {
    if (!searchQuery.trim()) return projects

    const query = searchQuery.toLowerCase()
    return projects.filter(project =>
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.tech.some(t => t.toLowerCase().includes(query))
    )
  }, [searchQuery, projects])

  return (
    <div className="min-h-screen bg-background text-foreground font-mono">
      {/* Navigation */}
      <nav className="max-w-5xl mx-auto px-6 py-8 flex justify-between items-center">
        <Link href="/" className="text-xl hover:text-primary transition">
          vivendra
        </Link>
        <div className="flex gap-6 text-sm">
          <a href="#projects" className="hover:text-primary transition">projects</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 py-16">

        <h1 className="text-3xl mb-4">hi, i&apos;m vivendra.</h1>
        <div className="text-muted-foreground text-base leading-relaxed space-y-2">
          <div>i&apos;m a developer interested in fullstack web, iot, blockchain, networking technologies and ai. Currently a student at APU, passionate about technology and continuous learning.</div>
          <div className="pt-2">
            <a href="https://drive.google.com/file/d/1zkY4enOx8jiE951Rzw6Ke_ryrN74r1jE/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">resume</a>
            {' '}or{' '}
            <a href="mailto:vivendraaaa@gmail.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">vivendraaaa@gmail.com</a>
                </div>
                <div className="flex items-center gap-2 text-base text-muted-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="m560-120-57-57 144-143H200v-480h80v400h367L503-544l56-57 241 241-240 240Z"/></svg>
                  <span>
                    <span className="font-bold">Part-time Sales Advisor</span> @{' '}
                    <a href="https://www.jdsports.my/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 font-semibold font-serif">JD Sports Malaysia</a>
                  </span>
                </div>

                <div className="flex items-center gap-2 text-base text-muted-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="m560-120-57-57 144-143H200v-480h80v400h367L503-544l56-57 241 241-240 240Z"/></svg>
                  <span>
                    <span className="font-bold">SYS ENG Intern</span> @{' '}
                    <a href="https://www.beyond2u.com/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 font-semibold font-serif">Beyond2u Sdn Bhd</a>{' '} | Cheras Operation Office, Bank Negara Malaysia & Sasana Kijang
                  </span>
                </div>

                <div className="flex items-center gap-2 text-base text-muted-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="m560-120-57-57 144-143H200v-480h80v400h367L503-544l56-57 241 241-240 240Z"/></svg>
                  <span>
                    <span className="font-bold">Diploma in ICT</span> @{' '}
                    <a href="https://www.apu.edu.my/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 font-semibold font-serif">APU</a>
                  </span>
                </div>
              </div>

      </section>

      <div className="w-full">
        <ul className="mt-5 flex items-center justify-center gap-4">
                  <li className="relative group">
                    <a
                      href="https://www.linkedin.com/in/vivendra-veeraiah/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-border bg-background text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:text-white hover:shadow-[3px_2px_45px_0px_rgb(0_0_0_/_12%)]"
                    >
                      <span className="absolute inset-x-0 bottom-0 h-0 bg-[#0274b3] transition-all duration-300 group-hover:h-full" />
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="relative z-10 h-5 w-5" aria-hidden="true">
                        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
                      </svg>
                    </a>
                    <span className="pointer-events-none absolute left-1/2 -top-2 -translate-x-1/2 rounded bg-[#0274b3] px-2 py-1 text-xs text-white opacity-0 transition-all duration-300 group-hover:-top-11 group-hover:opacity-100">
                      LinkedIn
                    </span>
                  </li>
                  <li className="relative group">
                    <a
                      href="https://github.com/vivendraaaa"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-border bg-background text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:text-white hover:shadow-[3px_2px_45px_0px_rgb(0_0_0_/_12%)]"
                    >
                      <span className="absolute inset-x-0 bottom-0 h-0 bg-[#24262a] transition-all duration-300 group-hover:h-full" />
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="relative z-10 h-5 w-5" aria-hidden="true">
                        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
                      </svg>
                    </a>
                    <span className="pointer-events-none absolute left-1/2 -top-2 -translate-x-1/2 rounded bg-[#24262a] px-2 py-1 text-xs text-white opacity-0 transition-all duration-300 group-hover:-top-11 group-hover:opacity-100">
                      GitHub
                    </span>
                  </li>
                  <li className="relative group">
                    <a
                      href="https://www.instagram.com/vivendra_veeraiah/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-border bg-background text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:text-white hover:shadow-[3px_2px_45px_0px_rgb(0_0_0_/_12%)]"
                    >
                      <span className="absolute inset-x-0 bottom-0 h-0 bg-[linear-gradient(45deg,#405de6,#5b51db,#b33ab4,#c135b4,#e1306c,#fd1f1f)] transition-all duration-300 group-hover:h-full" />
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="relative z-10 h-5 w-5" aria-hidden="true">
                        <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334" />
                      </svg>
                    </a>
                    <span className="pointer-events-none absolute left-1/2 -top-2 -translate-x-1/2 rounded bg-[linear-gradient(45deg,#405de6,#5b51db,#b33ab4,#c135b4,#e1306c,#fd1f1f)] px-2 py-1 text-xs text-white opacity-0 transition-all duration-300 group-hover:-top-11 group-hover:opacity-100">
                      Instagram
                    </span>
                  </li>
                  <li className="relative group">
                    <a
                      href="http://discord.com/users/1146331674494382110"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Discord"
                      className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-border bg-background text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:text-white hover:shadow-[3px_2px_45px_0px_rgb(0_0_0_/_12%)]"
                    >
                      <span className="absolute inset-x-0 bottom-0 h-0 bg-[#5865f2] transition-all duration-300 group-hover:h-full" />
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="relative z-10 h-5 w-5" aria-hidden="true">
                        <path d="M20.317 4.369a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.078.037c-.211.375-.447.864-.608 1.249-1.844-.276-3.68-.276-5.493 0-.161-.395-.405-.874-.617-1.249a.077.077 0 0 0-.078-.037 19.736 19.736 0 0 0-4.885 1.515.07.07 0 0 0-.032.027C.533 9.045-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.019.076.076 0 0 0 .084-.027c.463-.63.874-1.295 1.226-1.99a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.076.076 0 0 1-.008-.127c.126-.094.252-.192.373-.29a.074.074 0 0 1 .077-.01c3.927 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.122.098.247.196.374.29a.076.076 0 0 1-.007.127 12.3 12.3 0 0 1-1.873.892.076.076 0 0 0-.041.106c.36.695.771 1.36 1.225 1.99a.076.076 0 0 0 .084.027 19.9 19.9 0 0 0 6.002-3.019.077.077 0 0 0 .032-.057c.5-5.177-.838-9.674-3.549-13.661a.061.061 0 0 0-.031-.028zM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.419s.955-2.419 2.157-2.419c1.21 0 2.176 1.094 2.157 2.419 0 1.334-.955 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419s.955-2.419 2.157-2.419c1.21 0 2.176 1.094 2.157 2.419 0 1.334-.947 2.419-2.157 2.419z" />
                      </svg>
                    </a>
                    <span className="pointer-events-none absolute left-1/2 -top-2 -translate-x-1/2 rounded bg-[#5865f2] px-2 py-1 text-xs text-white opacity-0 transition-all duration-300 group-hover:-top-11 group-hover:opacity-100">
                      Discord
                    </span>
                  </li>
                </ul>
      </div>

      {/* Projects Grid */}
      <section id="projects" className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl mb-2">projects</h2>
        <p className="text-muted-foreground text-sm mb-6">
          exploring new tech stacks.<br />
          i'm always eager to learn and create.
        </p>

        {/* Search Bar */}
        <input
          type="text"
          placeholder="search projects by name or tech..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2 mb-8 bg-muted border border-border rounded-lg text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:border-primary transition"
        />

        {filteredProjects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-sm">no projects found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="text-left group cursor-pointer transition rounded-lg border border-border hover:border-primary overflow-hidden"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="block"
                >
                  {/* Thumbnail */}
                  <div className="aspect-video bg-muted overflow-hidden group-hover:scale-105 transition duration-300">
                    {project.media.src ? (
                      project.media.type === 'image' ? (
                        <Image
                          src={project.media.src}
                          alt={project.media.alt}
                          width={500}
                          height={280}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                      <video
                          src={project.media.src}
                          muted
                          playsInline
                          autoPlay
                          loop
                          className="w-full h-full object-cover"
                        />
                      )
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">
                        {project.media.alt}
                      </div>
                    )}
                  </div>
                </Link>

                {/* Card Info */}
                <div className="p-4">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex-1">
                      <h3 className="text-lg font-medium group-hover:text-primary transition">{project.title}</h3>
                      <p className="text-muted-foreground text-sm">{project.year}</p>
                    </div>
                    {project.githubUrl && (
                      <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="shrink-0 text-muted-foreground hover:text-primary transition p-1"
                          aria-label="GitHub repository"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
                          </svg>
                        </a>
                    )}
                  </div>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t, i) => (
                      <span key={i} className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded border border-border">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
      <div className="max-w-5xl mx-auto px-6 py-6 text-center text-sm text-muted-foreground">
        <p>
          See more on GitHub {' '} 
          <a href="https://github.com/vivendraaaa" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">vivendraaaa</a>
          {' '} and several others.
        </p>
      </div>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-6 py-16 text-center text-muted-foreground text-xs">
        <p>built with next.js, react and tailwind css</p>
      </footer>
    </div>
  )
}
