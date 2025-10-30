"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Play, ArrowLeft, Award } from "lucide-react"
import Navigation from "@/components/navigation"

interface Session {
  id: string
  title: string
  description: string
  videoUrl: string
  duration?: string
}

interface Course {
  id: string
  title: string
  description: string
  thumbnail: string
  videoUrl: string
  instructor: string
  sessions?: Session[]
}

export default function CourseSessionsPage() {
  const params = useParams()
  const router = useRouter()
  const courseId = params.courseId as string

  const [course, setCourse] = useState<Course | null>(null)
  const [selectedSession, setSelectedSession] = useState<Session | null>(null)
  const [showCertificateForm, setShowCertificateForm] = useState(false)
  const [userName, setUserName] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedCourses = localStorage.getItem("techlearner_courses")
    if (savedCourses) {
      const courses = JSON.parse(savedCourses)
      const found = courses.find((c: Course) => c.id === courseId)
      if (found) {
        setCourse(found)
        if (found.sessions && found.sessions.length > 0) {
          setSelectedSession(found.sessions[0])
        }
      }
    }
    setLoading(false)
  }, [courseId])

  const generateCertificate = () => {
    if (!userName.trim() || !course) {
      alert("Please enter your name")
      return
    }

    const certificate = {
      id: Date.now().toString(),
      courseName: course.title,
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
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <Navigation />
        <div className="pt-24 pb-12 px-4 flex items-center justify-center">
          <p className="text-muted-foreground">Loading course...</p>
        </div>
      </main>
    )
  }

  if (!course) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <Navigation />
        <div className="pt-24 pb-12 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-3xl font-bold mb-4">Course not found</h1>
            <button
              onClick={() => router.push("/courses")}
              className="inline-flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg hover-glow transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Courses
            </button>
          </div>
        </div>
      </main>
    )
  }

  const sessions = course.sessions || []

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />

      <div className="pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <button
            onClick={() => router.push("/courses")}
            className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Courses
          </button>

          <div className="mb-8">
            <h1 className="text-4xl font-black mb-2">{course.title}</h1>
            <p className="text-muted-foreground mb-2">{course.description}</p>
            <p className="text-primary font-semibold">Instructor: {course.instructor}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Video Player */}
            <div className="lg:col-span-2">
              {selectedSession ? (
                <div className="cyber-border rounded-lg overflow-hidden bg-card/50 backdrop-blur">
                  <div className="relative pt-[56.25%] bg-black">
                    {selectedSession.videoUrl.includes("youtube") ? (
                      <iframe
                        src={selectedSession.videoUrl}
                        className="absolute inset-0 w-full h-full"
                        allowFullScreen
                        title={selectedSession.title}
                      />
                    ) : (
                      <video src={selectedSession.videoUrl} controls className="absolute inset-0 w-full h-full" />
                    )}
                  </div>
                  <div className="p-6">
                    <h2 className="text-2xl font-bold mb-2">{selectedSession.title}</h2>
                    <p className="text-muted-foreground mb-4">{selectedSession.description}</p>
                    {selectedSession.duration && (
                      <p className="text-sm text-secondary font-semibold mb-4">Duration: {selectedSession.duration}</p>
                    )}
                    <button
                      onClick={() => setShowCertificateForm(true)}
                      className="w-full py-3 bg-secondary text-secondary-foreground rounded-lg font-bold hover-glow hover:scale-105 transition-transform flex items-center justify-center gap-2"
                    >
                      <Award className="w-5 h-5" />
                      Complete & Get Certificate
                    </button>
                  </div>
                </div>
              ) : (
                <div className="cyber-border rounded-lg bg-card/50 backdrop-blur p-12 text-center">
                  <p className="text-muted-foreground">No sessions available for this course</p>
                </div>
              )}
            </div>

            {/* Sessions List */}
            <div className="lg:col-span-1">
              <div className="cyber-border rounded-lg bg-card/50 backdrop-blur p-6">
                <h3 className="text-xl font-bold mb-4">
                  <span className="text-primary">Course</span> Sessions
                </h3>
                <div className="space-y-2 max-h-[600px] overflow-y-auto">
                  {sessions.length === 0 ? (
                    <p className="text-muted-foreground text-sm">No sessions available</p>
                  ) : (
                    sessions.map((session) => (
                      <button
                        key={session.id}
                        onClick={() => setSelectedSession(session)}
                        className={`w-full text-left p-3 rounded-lg transition-all border ${
                          selectedSession?.id === session.id
                            ? "bg-primary/20 border-primary text-primary"
                            : "border-border hover:border-primary/50 hover:bg-muted"
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <Play className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-sm line-clamp-2">{session.title}</p>
                            {session.duration && (
                              <p className="text-xs text-muted-foreground mt-1">{session.duration}</p>
                            )}
                          </div>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Form Modal */}
      {showCertificateForm && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur z-50 flex items-center justify-center p-4"
          onClick={() => setShowCertificateForm(false)}
        >
          <div className="bg-card rounded-lg max-w-md w-full p-8 cyber-border" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-2xl font-bold mb-4 text-primary">Generate Certificate</h3>
            <p className="text-muted-foreground mb-6">Enter your name to generate your certificate of completion</p>

            <input
              type="text"
              placeholder="Enter your full name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && generateCertificate()}
              className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary mb-4"
              autoFocus
            />

            <div className="flex gap-3">
              <button
                onClick={generateCertificate}
                className="flex-1 py-2 bg-secondary text-secondary-foreground rounded-lg font-bold hover-glow transition-colors"
              >
                Generate
              </button>
              <button
                onClick={() => setShowCertificateForm(false)}
                className="flex-1 py-2 border border-border rounded-lg font-bold hover:bg-muted transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
