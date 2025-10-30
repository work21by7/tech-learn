"use client"

import { useState, useEffect } from "react"
import { Lock, Upload, Plus, X } from "lucide-react"
import Navigation from "@/components/navigation"

interface Course {
  id: string
  title: string
  description: string
  thumbnail: string
  videoUrl: string
  instructor: string
  sessions: Session[]
}

interface Session {
  id: string
  title: string
  description: string
  videoUrl: string
  duration?: string
}

const PASSWORDS = ["cyber", "security", "learn"]

const SAMPLE_COURSE: Course = {
  id: "sample-1",
  title: "Introduction to Cybersecurity Fundamentals",
  description:
    "Learn the basics of cybersecurity, including common threats, defense mechanisms, and best practices for protecting your digital assets.",
  thumbnail: "/cybersecurity-training.jpg",
  videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  instructor: "Krishna",
  sessions: [
    {
      id: "session-1",
      title: "Introduction to Cybersecurity",
      description: "Learn the fundamentals of cybersecurity and why it matters",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      duration: "15 min",
    },
    {
      id: "session-2",
      title: "Common Threats and Vulnerabilities",
      description: "Understand the most common cyber threats and how to identify them",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      duration: "20 min",
    },
  ],
}

export default function AdminPage() {
  const [passwordSteps, setPasswordSteps] = useState([false, false, false])
  const [currentStep, setCurrentStep] = useState(0)
  const [passwordInput, setPasswordInput] = useState("")
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [courses, setCourses] = useState<Course[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null)
  const [showSessionForm, setShowSessionForm] = useState(false)
  const [selectedCourseForSession, setSelectedCourseForSession] = useState<string | null>(null)
  const [editingSessionId, setEditingSessionId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    thumbnail: "",
    videoUrl: "",
    instructor: "",
  })
  const [sessionFormData, setSessionFormData] = useState({
    title: "",
    description: "",
    videoUrl: "",
    duration: "",
  })

  useEffect(() => {
    const savedCourses = localStorage.getItem("techlearner_courses")
    if (savedCourses) {
      const loadedCourses = JSON.parse(savedCourses).map((course: Course) => ({
        ...course,
        sessions: course.sessions || [],
      }))
      setCourses(loadedCourses)
    } else {
      setCourses([SAMPLE_COURSE])
      localStorage.setItem("techlearner_courses", JSON.stringify([SAMPLE_COURSE]))
    }

    const isAuthenticated = localStorage.getItem("techlearner_admin_authenticated")
    if (isAuthenticated === "true") {
      setIsUnlocked(true)
    }
  }, [])

  const handlePasswordSubmit = () => {
    if (passwordInput.toLowerCase() === PASSWORDS[currentStep]) {
      const newSteps = [...passwordSteps]
      newSteps[currentStep] = true
      setPasswordSteps(newSteps)

      if (currentStep < 2) {
        setCurrentStep(currentStep + 1)
        setPasswordInput("")
      } else {
        setIsUnlocked(true)
        localStorage.setItem("techlearner_admin_authenticated", "true")
      }
    } else {
      alert("Incorrect password!")
      setPasswordInput("")
    }
  }

  const handleEditCourse = (course: Course) => {
    setFormData({
      title: course.title,
      description: course.description,
      thumbnail: course.thumbnail,
      videoUrl: course.videoUrl,
      instructor: course.instructor,
    })
    setEditingCourseId(course.id)
    setShowForm(true)
  }

  const handleAddCourse = () => {
    if (!formData.title || !formData.videoUrl) {
      alert("Please fill in title and video URL")
      return
    }

    if (editingCourseId) {
      // Edit existing course
      const updated = courses.map((c) =>
        c.id === editingCourseId
          ? {
              ...c,
              ...formData,
              thumbnail: formData.thumbnail || "/course-thumbnail.png",
            }
          : c,
      )
      setCourses(updated)
      localStorage.setItem("techlearner_courses", JSON.stringify(updated))
      setEditingCourseId(null)
    } else {
      // Add new course
      const newCourse: Course = {
        id: Date.now().toString(),
        ...formData,
        thumbnail: formData.thumbnail || "/course-thumbnail.png",
        sessions: [],
      }

      const updated = [...courses, newCourse]
      setCourses(updated)
      localStorage.setItem("techlearner_courses", JSON.stringify(updated))
    }

    setFormData({
      title: "",
      description: "",
      thumbnail: "",
      videoUrl: "",
      instructor: "",
    })
    setShowForm(false)
  }

  const handleCancelEdit = () => {
    setEditingCourseId(null)
    setFormData({
      title: "",
      description: "",
      thumbnail: "",
      videoUrl: "",
      instructor: "",
    })
    setShowForm(false)
  }

  const handleAddSession = () => {
    if (!sessionFormData.title || !sessionFormData.videoUrl) {
      alert("Please fill in session title and video URL")
      return
    }

    if (!selectedCourseForSession) return

    const updated = courses.map((course) => {
      if (course.id === selectedCourseForSession) {
        if (editingSessionId) {
          // Edit existing session
          return {
            ...course,
            sessions: course.sessions.map((s) => (s.id === editingSessionId ? { ...s, ...sessionFormData } : s)),
          }
        } else {
          // Add new session
          const newSession: Session = {
            id: Date.now().toString(),
            ...sessionFormData,
          }
          return {
            ...course,
            sessions: [...course.sessions, newSession],
          }
        }
      }
      return course
    })

    setCourses(updated)
    localStorage.setItem("techlearner_courses", JSON.stringify(updated))
    setSessionFormData({ title: "", description: "", videoUrl: "", duration: "" })
    setShowSessionForm(false)
    setEditingSessionId(null)
  }

  const handleEditSession = (session: Session) => {
    setSessionFormData({
      title: session.title,
      description: session.description,
      videoUrl: session.videoUrl,
      duration: session.duration || "",
    })
    setEditingSessionId(session.id)
    setShowSessionForm(true)
  }

  const handleDeleteSession = (courseId: string, sessionId: string) => {
    const updated = courses.map((course) => {
      if (course.id === courseId) {
        return {
          ...course,
          sessions: course.sessions.filter((s) => s.id !== sessionId),
        }
      }
      return course
    })

    setCourses(updated)
    localStorage.setItem("techlearner_courses", JSON.stringify(updated))
  }

  const handleLockPanel = () => {
    setIsUnlocked(false)
    setPasswordSteps([false, false, false])
    setCurrentStep(0)
    setPasswordInput("")
    localStorage.removeItem("techlearner_admin_authenticated")
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />

      <div className="pt-24 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-black mb-8">
            <Lock className="inline w-10 h-10 mr-3 text-accent" />
            Admin Panel
          </h1>

          {!isUnlocked ? (
            <div className="cyber-border rounded-lg p-8 bg-card/50 backdrop-blur">
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4">3-Step Authentication</h2>
                <p className="text-muted-foreground mb-6">Enter the passwords in sequence to unlock the admin panel</p>

                <div className="flex gap-2 mb-8">
                  {passwordSteps.map((completed, idx) => (
                    <div
                      key={idx}
                      className={`flex-1 h-2 rounded-full transition-all ${completed ? "bg-secondary" : "bg-muted"}`}
                    />
                  ))}
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">
                    Step {currentStep + 1} of 3: Enter Password
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="password"
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handlePasswordSubmit()}
                      placeholder="Enter password..."
                      className="flex-1 px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <button
                      onClick={handlePasswordSubmit}
                      className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-bold hover-glow hover:scale-105 transition-transform"
                    >
                      Submit
                    </button>
                  </div>
                </div>

                <div className="text-xs text-muted-foreground">
                  <p>Hint: Think about the platform name and its core concepts</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <div className="cyber-border rounded-lg p-6 bg-secondary/10 backdrop-blur">
                  <p className="text-secondary font-bold flex items-center gap-2">
                    <Lock className="w-5 h-5" />
                    Admin Panel Unlocked
                  </p>
                </div>
                <button
                  onClick={handleLockPanel}
                  className="px-6 py-2 bg-destructive text-destructive-foreground rounded-lg font-bold hover-glow hover:scale-105 transition-transform flex items-center gap-2"
                >
                  <Lock className="w-5 h-5" />
                  Lock Panel
                </button>
              </div>

              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold">Course Management</h2>
                <button
                  onClick={() => {
                    handleCancelEdit()
                    setShowForm(!showForm)
                  }}
                  className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-bold hover-glow hover:scale-105 transition-transform flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Add Course
                </button>
              </div>

              {showForm && (
                <div className="cyber-border rounded-lg p-6 bg-card/50 backdrop-blur">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold">{editingCourseId ? "Edit Course" : "Add New Course"}</h3>
                    <button onClick={handleCancelEdit} className="text-muted-foreground hover:text-foreground">
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Course Title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <textarea
                      placeholder="Course Description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      rows={3}
                    />
                    <input
                      type="text"
                      placeholder="Instructor Name"
                      value={formData.instructor}
                      onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="text"
                      placeholder="Video URL (YouTube embed or direct link)"
                      value={formData.videoUrl}
                      onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="text"
                      placeholder="Thumbnail URL (optional)"
                      value={formData.thumbnail}
                      onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <button
                      onClick={handleAddCourse}
                      className="w-full px-6 py-2 bg-secondary text-secondary-foreground rounded-lg font-bold hover-glow hover:scale-105 transition-transform flex items-center justify-center gap-2"
                    >
                      <Upload className="w-5 h-5" />
                      {editingCourseId ? "Update Course" : "Upload Course"}
                    </button>
                  </div>
                </div>
              )}

              <div className="grid gap-4">
                {courses.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No courses added yet</p>
                ) : (
                  courses.map((course) => (
                    <div key={course.id} className="cyber-border rounded-lg p-4 bg-card/50 backdrop-blur">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <h3 className="font-bold text-lg">{course.title}</h3>
                          <p className="text-sm text-muted-foreground">{course.description}</p>
                          <p className="text-xs text-primary mt-2">Instructor: {course.instructor}</p>
                        </div>
                        <button
                          onClick={() => handleEditCourse(course)}
                          className="ml-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover-glow hover:scale-105 transition-transform text-sm"
                        >
                          Edit
                        </button>
                      </div>

                      <div className="border-t border-border pt-4">
                        <div className="flex justify-between items-center mb-3">
                          <h4 className="font-semibold text-secondary">Sessions ({course.sessions?.length || 0})</h4>
                          <button
                            onClick={() => {
                              setSelectedCourseForSession(course.id)
                              setShowSessionForm(true)
                              setEditingSessionId(null)
                              setSessionFormData({ title: "", description: "", videoUrl: "", duration: "" })
                            }}
                            className="px-3 py-1 bg-secondary text-secondary-foreground rounded text-sm font-semibold hover-glow transition-transform"
                          >
                            <Plus className="w-4 h-4 inline mr-1" />
                            Add Session
                          </button>
                        </div>

                        {course.sessions.length === 0 ? (
                          <p className="text-xs text-muted-foreground">No sessions added yet</p>
                        ) : (
                          <div className="space-y-2">
                            {course.sessions.map((session) => (
                              <div
                                key={session.id}
                                className="bg-muted/30 p-3 rounded flex justify-between items-start"
                              >
                                <div className="flex-1">
                                  <p className="font-semibold text-sm">{session.title}</p>
                                  <p className="text-xs text-muted-foreground">{session.description}</p>
                                  {session.duration && (
                                    <p className="text-xs text-primary mt-1">Duration: {session.duration}</p>
                                  )}
                                </div>
                                <div className="flex gap-2 ml-2">
                                  <button
                                    onClick={() => {
                                      setSelectedCourseForSession(course.id)
                                      handleEditSession(session)
                                    }}
                                    className="px-2 py-1 bg-primary text-primary-foreground rounded text-xs hover-glow transition-transform"
                                  >
                                    Edit
                                  </button>
                                  <button
                                    onClick={() => handleDeleteSession(course.id, session.id)}
                                    className="px-2 py-1 bg-destructive text-destructive-foreground rounded text-xs hover-glow transition-transform"
                                  >
                                    Delete
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {showSessionForm && selectedCourseForSession && (
                <div className="cyber-border rounded-lg p-6 bg-card/50 backdrop-blur">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold">{editingSessionId ? "Edit Session" : "Add New Session"}</h3>
                    <button
                      onClick={() => {
                        setShowSessionForm(false)
                        setEditingSessionId(null)
                        setSessionFormData({ title: "", description: "", videoUrl: "", duration: "" })
                      }}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Session Title"
                      value={sessionFormData.title}
                      onChange={(e) => setSessionFormData({ ...sessionFormData, title: e.target.value })}
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <textarea
                      placeholder="Session Description"
                      value={sessionFormData.description}
                      onChange={(e) => setSessionFormData({ ...sessionFormData, description: e.target.value })}
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      rows={2}
                    />
                    <input
                      type="text"
                      placeholder="Video URL"
                      value={sessionFormData.videoUrl}
                      onChange={(e) => setSessionFormData({ ...sessionFormData, videoUrl: e.target.value })}
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="text"
                      placeholder="Duration (e.g., 15 min)"
                      value={sessionFormData.duration}
                      onChange={(e) => setSessionFormData({ ...sessionFormData, duration: e.target.value })}
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <button
                      onClick={handleAddSession}
                      className="w-full px-6 py-2 bg-secondary text-secondary-foreground rounded-lg font-bold hover-glow hover:scale-105 transition-transform"
                    >
                      {editingSessionId ? "Update Session" : "Add Session"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
