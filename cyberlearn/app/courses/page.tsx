"use client"

import { useEffect, useState } from "react"
import { Play, Trash2 } from "lucide-react"
import Navigation from "@/components/navigation"
import Link from "next/link"

interface Course {
  id: string
  title: string
  description: string
  thumbnail: string
  videoUrl: string
  instructor: string
}

interface Certificate {
  id: string
  courseName: string
  userName: string
  completionDate: string
  certificateNumber: string
}

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([])
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)
  const [showCertificateForm, setShowCertificateForm] = useState(false)
  const [userName, setUserName] = useState("")
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    const savedCourses = localStorage.getItem("techlearner_courses")
    if (savedCourses) {
      setCourses(JSON.parse(savedCourses))
    }
    const adminAuth = localStorage.getItem("techlearner_admin_authenticated")
    setIsAdmin(adminAuth === "true")
  }, [])

  const deleteCourse = (id: string) => {
    if (!isAdmin) {
      alert("Only admins can delete courses. Please authenticate in the admin panel first.")
      return
    }
    const updated = courses.filter((c) => c.id !== id)
    setCourses(updated)
    localStorage.setItem("techlearner_courses", JSON.stringify(updated))
  }

  const generateCertificate = () => {
    if (!userName.trim() || !selectedCourse) {
      alert("Please enter your name")
      return
    }

    const certificate: Certificate = {
      id: Date.now().toString(),
      courseName: selectedCourse.title,
      userName: userName,
      completionDate: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      certificateNumber: `TL-${Date.now().toString().slice(-8)}`,
    }

    const savedCerts = localStorage.getItem("techlearner_certificates")
    const certificates = savedCerts ? JSON.parse(savedCerts) : []
    certificates.push(certificate)
    localStorage.setItem("techlearner_certificates", JSON.stringify(certificates))

    alert(`Certificate generated successfully! Certificate #${certificate.certificateNumber}`)
    setUserName("")
    setShowCertificateForm(false)
    setSelectedCourse(null)
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />

      <div className="pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h1 className="text-5xl font-black mb-4">
              <span className="text-primary">Tech</span>
              <span className="text-secondary">Courses</span>
            </h1>
            <p className="text-muted-foreground text-lg">Explore our collection of cybersecurity and tech courses</p>
          </div>

          {courses.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-2xl text-muted-foreground mb-4">No courses available yet</p>
              <p className="text-muted-foreground">Check back soon or visit the admin panel to add courses</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <Link
                  key={course.id}
                  href={`/courses/${course.id}`}
                  className="cyber-border rounded-lg overflow-hidden bg-card/50 backdrop-blur hover-glow transition-all group cursor-pointer block"
                >
                  <div className="relative h-40 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center overflow-hidden">
                    <img
                      src={course.thumbnail || "/placeholder.svg"}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex items-center justify-center">
                      <Play className="w-12 h-12 text-primary group-hover:scale-125 transition-transform" />
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg mb-2 line-clamp-2">{course.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{course.description}</p>
                    <p className="text-xs text-primary font-semibold mb-4">Instructor: {course.instructor}</p>
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        deleteCourse(course.id)
                      }}
                      className={`w-full py-2 border rounded hover:bg-destructive/10 transition-colors flex items-center justify-center gap-2 ${
                        isAdmin
                          ? "text-destructive border-destructive cursor-pointer"
                          : "text-muted-foreground border-muted-foreground cursor-not-allowed opacity-50"
                      }`}
                      disabled={!isAdmin}
                    >
                      <Trash2 className="w-4 h-4" />
                      {isAdmin ? "Delete" : "Admin Only"}
                    </button>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
