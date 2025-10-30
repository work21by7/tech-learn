"use client"

import { useEffect, useState, useRef } from "react"
import { Download, Trash2, Eye, X } from "lucide-react"
import Navigation from "@/components/navigation"

interface Certificate {
  id: string
  courseName: string
  userName: string
  completionDate: string
  certificateNumber: string
}

export default function CertificatesPage() {
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [previewCert, setPreviewCert] = useState<Certificate | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const savedCerts = localStorage.getItem("techlearner_certificates")
    if (savedCerts) {
      setCertificates(JSON.parse(savedCerts))
    }
  }, [])

  const drawCertificate = (cert: Certificate, canvas: HTMLCanvasElement) => {
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = 1200
    canvas.height = 800

    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, 1200, 800)
    gradient.addColorStop(0, "#0a0e27")
    gradient.addColorStop(1, "#1a1f3a")
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 1200, 800)

    // Border
    ctx.strokeStyle = "rgba(0, 217, 255, 0.8)"
    ctx.lineWidth = 8
    ctx.strokeRect(40, 40, 1120, 720)

    // Inner border
    ctx.strokeStyle = "rgba(0, 255, 136, 0.6)"
    ctx.lineWidth = 2
    ctx.strokeRect(60, 60, 1080, 680)

    // Title
    ctx.font = "bold 72px Orbitron"
    ctx.fillStyle = "rgba(0, 217, 255, 0.9)"
    ctx.textAlign = "center"
    ctx.fillText("CERTIFICATE OF COMPLETION", 600, 150)

    // Subtitle
    ctx.font = "24px Poppins"
    ctx.fillStyle = "rgba(0, 255, 136, 0.8)"
    ctx.fillText("TechLearner Academy", 600, 200)

    // Course name
    ctx.font = "48px Orbitron"
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)"
    ctx.fillText(cert.courseName, 600, 350)

    // Recipient
    ctx.font = "28px Poppins"
    ctx.fillStyle = "rgba(200, 200, 200, 0.8)"
    ctx.fillText("This certifies that", 600, 420)

    ctx.font = "bold 40px Orbitron"
    ctx.fillStyle = "rgba(0, 217, 255, 0.9)"
    ctx.fillText(cert.userName, 600, 480)

    // Completion text
    ctx.font = "24px Poppins"
    ctx.fillStyle = "rgba(200, 200, 200, 0.8)"
    ctx.fillText("has successfully completed the course", 600, 540)

    // Date and certificate number
    ctx.font = "18px Poppins"
    ctx.fillStyle = "rgba(150, 150, 150, 0.7)"
    ctx.textAlign = "left"
    ctx.fillText(`Date: ${cert.completionDate}`, 150, 700)
    ctx.textAlign = "right"
    ctx.fillText(`Certificate #${cert.certificateNumber}`, 1050, 700)
  }

  const downloadCertificate = (cert: Certificate, format: "png" = "png") => {
    const canvas = document.createElement("canvas")
    canvas.width = 1200
    canvas.height = 800

    const ctx = canvas.getContext("2d")
    if (!ctx) {
      console.error("[v0] Failed to get canvas context")
      return
    }

    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, 1200, 800)
    gradient.addColorStop(0, "#0a0e27")
    gradient.addColorStop(1, "#1a1f3a")
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 1200, 800)

    // Border
    ctx.strokeStyle = "rgba(0, 217, 255, 0.8)"
    ctx.lineWidth = 8
    ctx.strokeRect(40, 40, 1120, 720)

    // Inner border
    ctx.strokeStyle = "rgba(0, 255, 136, 0.6)"
    ctx.lineWidth = 2
    ctx.strokeRect(60, 60, 1080, 680)

    // Title
    ctx.font = "bold 72px Orbitron, sans-serif"
    ctx.fillStyle = "rgba(0, 217, 255, 0.9)"
    ctx.textAlign = "center"
    ctx.fillText("CERTIFICATE OF COMPLETION", 600, 150)

    // Subtitle
    ctx.font = "24px Poppins, sans-serif"
    ctx.fillStyle = "rgba(0, 255, 136, 0.8)"
    ctx.fillText("TechLearner Academy", 600, 200)

    // Course name
    ctx.font = "48px Orbitron, sans-serif"
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)"
    ctx.fillText(cert.courseName, 600, 350)

    // Recipient
    ctx.font = "28px Poppins, sans-serif"
    ctx.fillStyle = "rgba(200, 200, 200, 0.8)"
    ctx.fillText("This certifies that", 600, 420)

    ctx.font = "bold 40px Orbitron, sans-serif"
    ctx.fillStyle = "rgba(0, 217, 255, 0.9)"
    ctx.fillText(cert.userName, 600, 480)

    // Completion text
    ctx.font = "24px Poppins, sans-serif"
    ctx.fillStyle = "rgba(200, 200, 200, 0.8)"
    ctx.fillText("has successfully completed the course", 600, 540)

    // Date and certificate number
    ctx.font = "18px Poppins, sans-serif"
    ctx.fillStyle = "rgba(150, 150, 150, 0.7)"
    ctx.textAlign = "left"
    ctx.fillText(`Date: ${cert.completionDate}`, 150, 700)
    ctx.textAlign = "right"
    ctx.fillText(`Certificate #${cert.certificateNumber}`, 1050, 700)

    // Trigger download
    try {
      const link = document.createElement("a")
      link.href = canvas.toDataURL("image/png", 1.0)
      link.download = `TechLearner-Certificate-${cert.certificateNumber}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error("[v0] Download failed:", error)
      alert("Failed to download certificate. Please try again.")
    }
  }

  const openPreview = (cert: Certificate) => {
    setPreviewCert(cert)
    setTimeout(() => {
      if (canvasRef.current) {
        drawCertificate(cert, canvasRef.current)
      }
    }, 0)
  }

  const deleteCertificate = (id: string) => {
    const updated = certificates.filter((c) => c.id !== id)
    setCertificates(updated)
    localStorage.setItem("techlearner_certificates", JSON.stringify(updated))
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />

      <div className="pt-24 pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h1 className="text-5xl font-black mb-4">
              <span className="text-primary">My</span>
              <span className="text-secondary">Certificates</span>
            </h1>
            <p className="text-muted-foreground text-lg">View and download your earned certificates</p>
          </div>

          {certificates.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-2xl text-muted-foreground mb-4">No certificates yet</p>
              <p className="text-muted-foreground">Complete courses to earn certificates</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certificates.map((cert) => (
                <div key={cert.id} className="cyber-border rounded-lg p-6 bg-card/50 backdrop-blur hover-glow">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-primary mb-2">{cert.courseName}</h3>
                    <p className="text-muted-foreground">Earned by: {cert.userName}</p>
                    <p className="text-sm text-secondary mt-2">Completed: {cert.completionDate}</p>
                    <p className="text-xs text-muted-foreground mt-1">Cert #: {cert.certificateNumber}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => openPreview(cert)}
                      className="flex-1 py-2 bg-secondary text-secondary-foreground rounded hover:bg-secondary/80 transition-colors flex items-center justify-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      Preview
                    </button>
                    <button
                      onClick={() => downloadCertificate(cert, "png")}
                      className="flex-1 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/80 transition-colors flex items-center justify-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                    <button
                      onClick={() => deleteCertificate(cert.id)}
                      className="py-2 px-4 text-destructive border border-destructive rounded hover:bg-destructive/10 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {previewCert && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur flex items-center justify-center z-50 p-4">
          <div className="bg-card border-2 border-primary rounded-lg p-6 max-w-4xl w-full max-h-[90vh] overflow-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-primary">Certificate Preview</h2>
              <button
                onClick={() => setPreviewCert(null)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex justify-center mb-6">
              <canvas
                ref={canvasRef}
                className="border-2 border-secondary rounded max-w-full"
                style={{ maxHeight: "400px" }}
              />
            </div>

            <div className="flex gap-3 justify-center">
              <button
                onClick={() => {
                  downloadCertificate(previewCert, "png")
                  setPreviewCert(null)
                }}
                className="py-2 px-6 bg-primary text-primary-foreground rounded hover:bg-primary/80 transition-colors flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download as PNG
              </button>
              <button
                onClick={() => setPreviewCert(null)}
                className="py-2 px-6 bg-muted text-muted-foreground rounded hover:bg-muted/80 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
